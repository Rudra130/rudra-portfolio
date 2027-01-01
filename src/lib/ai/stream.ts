import { isAction, type Answer, type Turn } from './actions';

export async function requestAnswer(
  question: string, turns: Turn[], signal: AbortSignal, update: (text: string) => void,
): Promise<Answer> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question,
      history: turns.slice(-4).map(turn => ({ question: turn.question, text: turn.text.slice(0, 1200) })),
    }),
    signal,
  });
  if (!response.ok || !response.body) throw new Error('AI unavailable');
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  const answer: Answer = { text: '' };
  let buffer = '';
  let finished = false;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const lines = (buffer + value).split('\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        const event = JSON.parse(line);
        if (event.error) throw new Error('AI unavailable');
        if (event.done) finished = true;
        if (!answer.action && isAction(event.action)) answer.action = event.action;
        if (typeof event.text === 'string') {
          answer.text += event.text;
          update(answer.text);
        }
      }
    }
  } finally {
    await reader.cancel();
  }
  if (!finished || !answer.text.trim()) throw new Error('Incomplete answer');
  return answer;
}
