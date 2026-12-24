import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface RahuGenAIContentProps {
  containerVariants: Variants;
  itemVariants: Variants;
}

const TOPICS = {
  agents: {
    label: 'LangGraph & Agents',
    points: [
      {
        title: 'Conditional graphs over rigid chains',
        body: 'Splitting lookup, SQL/tool generation, validation, and synthesis into separate nodes makes it clear which step failed instead of debugging one giant prompt.',
      },
      {
        title: 'Bounded retry loops',
        body: 'When a SQL check or tool call returns an error, the error message goes back into a fix node with a hard retry cap so it never spins forever.',
      },
      {
        title: 'Human approval before side effects',
        body: 'Checkpoint pauses let a person confirm anything that writes data or triggers an external action.',
      },
      {
        title: 'Spring AI for log analysis',
        body: 'Used Spring AI with read-only log queries at Salescode AI so engineers can ask what broke in a time range and get a concise summary.',
      },
    ],
  },
  rag: {
    label: 'RAG Retrieval',
    points: [
      {
        title: 'Hybrid search (dense + keyword)',
        body: 'Vector search misses exact error codes and column names; BM25 catches them. Combining both with Reciprocal Rank Fusion gives better recall for technical docs.',
      },
      {
        title: 'Parent-document chunking',
        body: 'Index small chunks so matching is sharp, then pass the surrounding section to the model so context does not get chopped off.',
      },
      {
        title: 'Re-ranking before generation',
        body: 'Narrowing candidates with a cross-encoder drops noisy chunks so the prompt stays smaller and cheaper.',
      },
      {
        title: 'Vector stores',
        body: 'Worked with Chroma, FAISS, and PostgreSQL with pgvector depending on whether the app needed local prototyping or relational filters.',
      },
    ],
  },
  safety: {
    label: 'Guardrails',
    points: [
      {
        title: 'Enforce permissions outside the prompt',
        body: 'Telling an LLM "only write SELECT" is not security. In NL2SQL and Log Investigation, a validation layer parses and rejects any mutating statement before it touches the database.',
      },
      {
        title: 'Input filtering & PII redaction',
        body: 'Screen prompts for obvious injection patterns and redact sensitive fields before sending payloads to external models.',
      },
      {
        title: 'Typed JSON outputs',
        body: 'Validate model responses with Pydantic schemas so downstream services fail loudly instead of parsing broken strings.',
      },
      {
        title: 'Ground-truth checks',
        body: 'Cross-check claims against retrieved snippets and prefer returning "not found in context" over guessing.',
      },
    ],
  },
  protocols: {
    label: 'MCP & SDKs',
    points: [
      {
        title: 'Model Context Protocol (MCP)',
        body: 'Exposing database queries and APIs behind small MCP servers lets you swap models without rewriting every integration.',
      },
      {
        title: 'OpenAI SDK function calling',
        body: 'Used typed tools and json_schema responses with streaming so UI state updates as results come back.',
      },
      {
        title: 'Google ADK',
        body: 'Built multi-turn agent prototypes with schema declarations and search grounding as part of Oracle Agentic AI prep.',
      },
      {
        title: 'NVIDIA NIM',
        body: 'Used NIM endpoints in NL2SQL for fast hosted inference behind a FastAPI service.',
      },
    ],
  },
} as const;

type TopicKey = keyof typeof TOPICS;

export const RahuGenAIContent: React.FC<RahuGenAIContentProps> = ({
  containerVariants,
  itemVariants,
}) => {
  const [activeTab, setActiveTab] = useState<TopicKey>('agents');
  const current = TOPICS[activeTab];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 max-w-[640px]"
    >
      <motion.div variants={itemVariants} className="space-y-4">
        <p className="text-[15px] text-[#d4d4d4] leading-[1.7]">
          Most demos stop at one prompt glued to an API. In real products the hard parts are
          grounding answers in the right data, restricting what a tool is allowed to do (like
          SELECT-only SQL), validating structured output, and handling failures cleanly when the
          model returns nonsense.
        </p>

        <p className="text-xs font-mono text-[#737373]">
          LangGraph · LangChain · Hybrid RAG · NeMo Guardrails · OpenAI SDK · MCP · Google ADK · NVIDIA NIM · Spring AI
        </p>

        <div className="border-t border-[#1f1f1f]">
          <a
            href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=7BA8D764E39E938D6DFDD2DCAB8FB79691641BB4172B812392D5A4DDE37483AB"
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 border-b border-[#1f1f1f] flex items-center justify-between gap-4 group"
          >
            <div>
              <p className="text-[14px] text-[#fafafa] font-medium group-hover:underline underline-offset-4">
                Agentic AI Certified Foundations Associate
              </p>
              <p className="text-xs font-mono text-[#737373]">
                Oracle University · Valid to Oct 2028
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#8a8a8a] group-hover:text-amber-400 shrink-0" />
          </a>

          <div className="py-3 border-b border-[#1f1f1f]">
            <p className="text-[14px] text-[#fafafa] font-medium">
              OCI Certified Generative AI Professional
            </p>
            <p className="text-xs font-mono text-[#737373]">
              Oracle Cloud Infrastructure · Verified
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[#1f1f1f] text-[13px] font-mono mb-2">
          {(Object.keys(TOPICS) as TopicKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`pb-2.5 border-b -mb-[1px] transition-colors cursor-pointer ${
                activeTab === key
                  ? 'text-[#fafafa] border-indigo-400'
                  : 'text-[#8a8a8a] border-transparent hover:text-[#d4d4d4]'
              }`}
            >
              {TOPICS[key].label}
            </button>
          ))}
        </div>

        <div>
          {current.points.map((pt) => (
            <div key={pt.title} className="py-4 border-b border-[#1f1f1f]">
              <h4 className="text-[15px] font-display font-medium text-[#fafafa]">
                {pt.title}
              </h4>
              <p className="text-[14px] text-[#9a9a9a] leading-relaxed mt-1">{pt.body}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};
