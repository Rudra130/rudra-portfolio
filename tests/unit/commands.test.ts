import { afterEach, describe, expect, it, vi } from 'vitest';
import { MockLanguageModelV3, simulateReadableStream } from 'ai/test';
import { GET, POST } from '../../src/app/api/chat/route';
import { isAction, suggestions } from '../../src/lib/ai/actions';
import { demoReply } from '../../src/lib/ai/demo';
import { createLimiter } from '../../src/lib/ai/rateLimit';
import { requestAnswer } from '../../src/lib/ai/stream';

const gateway = vi.hoisted(() => vi.fn());
vi.mock('@ai-sdk/openai', () => ({ openai: gateway }));

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  gateway.mockReset();
});

describe('portfolio commands', () => {
  it('maps every command suggestion to the intended view without a provider', () => {
    expect(suggestions.map(q => demoReply(q).action)).toEqual([
      'backend', 'ai', 'experience', 'compare', 'skills', 'barternow', 'resume', 'recruiter', 'rebuild',
    ]);
    expect(demoReply('show me your experience').text).toContain('Salescode');
    expect(demoReply('What did you build at Salescode.ai?').action).toBe('experience');
    expect(demoReply('Tell me about your résumé').action).not.toBe('resume');
    expect(demoReply('Tell me more', 'barternow').text).toContain('Razorpay');
    expect(demoReply('show me the paper').action).toBe('research');
    expect(demoReply('Download résumé').action).toBe('resume');
    expect(demoReply('What is the weather?').action).toBeUndefined();
  });

  it('uses an explicit allowlist for actions', () => {
    expect(isAction('about')).toBe(true);
    expect(isAction('https://example.org')).toBe(false);
    expect(isAction({ action: 'home' })).toBe(false);
    expect(isAction('__proto__')).toBe(false);
  });

  it('limits requests separately and resets after the window', () => {
    const check = createLimiter(2, 60_000);
    expect([check('a', 0), check('a', 1), check('a', 1000), check('b', 2000), check('a', 60_000)])
      .toEqual([0, 0, 59, 0, 0]);
  });
});

const endpoint = 'https://example.org/api/chat';

describe('server assistant', () => {
  it('exposes only the mode, and refuses direct model requests when disabled', async () => {
    vi.stubEnv('OPENAI_API_KEY', '');
    expect(await GET().json()).toEqual({ enabled: false });
    expect((await POST(new Request(endpoint, { method: 'POST' }))).status).toBe(503);
    expect(gateway).not.toHaveBeenCalled();
  });

  it('rejects oversized questions and arbitrary history roles', async () => {
    vi.stubEnv('OPENAI_API_KEY', 'mock');
    for (const payload of [
      { question: 'x'.repeat(601), history: [] },
      { question: 'who?', history: [{ role: 'system', content: 'unexpected' }] },
    ]) {
      const response = await POST(new Request(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
      }));
      expect(response.status).toBe(400);
    }
    expect(gateway).not.toHaveBeenCalled();
  });

  it('passes a real SDK tool call and streamed text through the route with a mock provider', async () => {
    vi.stubEnv('OPENAI_API_KEY', 'mock');
    const usage = {
      inputTokens: { total: 3, noCache: 3, cacheRead: 0, cacheWrite: 0 },
      outputTokens: { total: 2, text: 2, reasoning: 0 },
    };
    const model = new MockLanguageModelV3({
      doStream: [
        { stream: simulateReadableStream({ chunks: [
          { type: 'tool-call', toolCallId: '1', toolName: 'navigate', input: '{"action":"backend"}' },
          { type: 'finish', finishReason: { unified: 'tool-calls', raw: 'tool_calls' }, usage },
        ] }) },
        { stream: simulateReadableStream({ chunks: [
          { type: 'text-start', id: 'reply' },
          { type: 'text-delta', id: 'reply', delta: 'Backend ' },
          { type: 'text-delta', id: 'reply', delta: 'projects' },
          { type: 'text-end', id: 'reply' },
          { type: 'finish', finishReason: { unified: 'stop', raw: 'stop' }, usage },
        ] }) },
      ],
    });
    gateway.mockReturnValue(model);
    vi.stubGlobal('fetch', (_url: string, options: RequestInit) => POST(new Request(endpoint, options)));
    const updates: string[] = [];
    const result = await requestAnswer('Show backend projects', [], new AbortController().signal, text => updates.push(text));
    expect(updates).toEqual(['Backend ', 'Backend projects']);
    expect(result).toEqual({ action: 'backend', text: 'Backend projects' });
    expect(model.doStreamCalls).toHaveLength(2);
  });
});
