import React from 'react';
import type { Portfolio2DThemeTokens } from '../portfolio2dTheme';

interface MinimalAINotesSectionProps {
  t: Portfolio2DThemeTokens;
}

const AI_NOTES = [
  {
    label: 'LangGraph',
    note: 'Split schema lookup, generation, validation, and retries into separate nodes with hard retry caps and human confirmation before writes.',
  },
  {
    label: 'Hybrid RAG',
    note: 'Combine dense embeddings with BM25 keyword search (Reciprocal Rank Fusion) and re-ranking so exact error codes and column names are not missed.',
  },
  {
    label: 'Guardrails',
    note: 'Enforce permissions in code: validate SQL as SELECT-only before running it, redact PII before external API calls, and validate JSON with Pydantic.',
  },
  {
    label: 'MCP & SDKs',
    note: 'Expose APIs and databases behind small MCP servers and typed OpenAI SDK tool calls so model swaps stay cheap.',
  },
] as const;

export const MinimalAINotesSection: React.FC<MinimalAINotesSectionProps> = ({ t }) => {
  return (
    <section id="ai" className={`pt-14 pb-16 border-t scroll-mt-20 ${t.line}`}>
      <h2 className={`text-xs font-mono uppercase tracking-[0.14em] mb-8 ${t.muted}`}>
        How I build AI features
      </h2>

      <div className="space-y-4">
        {AI_NOTES.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-8"
          >
            <span className={`text-[13px] font-mono pt-0.5 ${t.muted}`}>{item.label}</span>
            <p className={`text-[14.5px] leading-relaxed ${t.text}`}>{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
