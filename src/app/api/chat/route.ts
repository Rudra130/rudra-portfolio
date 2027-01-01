import { openai } from '@ai-sdk/openai';
import { stepCountIs, streamText, tool } from 'ai';
import { z } from 'zod';
import { actions, isAction, suggestions } from '../../../lib/ai/actions';
import { demoReply } from '../../../lib/ai/demo';
import { createLimiter } from '../../../lib/ai/rateLimit';
import { prompt } from '../../../lib/ai/prompt';

export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const limit = createLimiter();
const question = z.string().trim().min(1).max(600);
const requestSchema = z.object({
  question,
  history: z.array(z.object({ question, text: z.string().max(1200) })).max(4),
});

export function GET() {
  return Response.json({ enabled: Boolean(process.env.OPENAI_API_KEY?.trim()) }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function readInput(request: Request) {
  if (!request.body || !request.headers.get('content-type')?.startsWith('application/json')) return;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let raw = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    raw += decoder.decode(value, { stream: true });
    if (raw.length > 16_384) {
      await reader.cancel();
      return;
    }
  }
  return requestSchema.safeParse(JSON.parse(raw + decoder.decode())).data;
}

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY?.trim()) return new Response(null, { status: 503 });
  if (request.headers.get('sec-fetch-site') === 'cross-site') return new Response(null, { status: 403 });
  // The deployment proxy must overwrite the forwarded address with a trusted value.
  const key = (process.env.VERCEL ? request.headers.get('x-vercel-forwarded-for') : null) ??
    request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() ?? 'local';
  const retry = limit(key.slice(0, 80));
  if (retry) return new Response(null, { status: 429, headers: { 'Retry-After': String(retry) } });
  const input = await readInput(request).catch(() => null);
  if (!input) return new Response(null, { status: 400 });
  // A named command always navigates to its advertised view, even with a model enabled.
  const command = suggestions.includes(input.question) ? demoReply(input.question).action : undefined;

  // No conversation state is shared by requests. Clients can only supply pairs of plain text.
  const result = streamText({
    model: openai(process.env.OPENAI_MODEL?.trim() || 'gpt-4.1-mini'),
    providerOptions: { openai: { store: false, parallelToolCalls: false } },
    system: prompt,
    messages: [
      ...input.history.flatMap(turn => [
        { role: 'user' as const, content: turn.question },
        { role: 'assistant' as const, content: turn.text },
      ]),
      { role: 'user', content: input.question },
    ],
    tools: {
      navigate: tool({
        description: 'Select a single existing portfolio view or command requested by the visitor.',
        inputSchema: z.object({ action: z.enum(actions) }),
        execute: async ({ action }) => command ?? action,
      }),
    },
    stopWhen: stepCountIs(2),
    toolChoice: command ? 'required' : 'auto',
    prepareStep: ({ stepNumber }) => stepNumber > 0 ? { toolChoice: 'none' } : {},
    maxOutputTokens: 220,
    maxRetries: 1,
    abortSignal: AbortSignal.any([request.signal, AbortSignal.timeout(25_000)]),
  });

  const encoder = new TextEncoder();
  const stream = result.fullStream.pipeThrough(new TransformStream({
    transform(part, controller) {
      const send = (event: object) => controller.enqueue(encoder.encode(JSON.stringify(event) + '\n'));
      if (part.type === 'text-delta') send({ text: part.text });
      if (part.type === 'tool-result' && part.toolName === 'navigate' && isAction(part.output)) {
        send({ action: part.output });
      }
      if (part.type === 'error' || part.type === 'abort') send({ error: true });
      if (part.type === 'finish') send({ done: true });
    },
  }));
  return new Response(stream, {
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store, no-transform' },
  });
}
