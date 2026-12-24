import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  Brain,
  Workflow,
  ShieldAlert,
  Terminal,
  CheckCircle2,
  Award,
  Database,
  ExternalLink,
} from 'lucide-react';

interface RahuGenAIContentProps {
  containerVariants: Variants;
  itemVariants: Variants;
}

export const RahuGenAIContent: React.FC<RahuGenAIContentProps> = ({
  containerVariants,
  itemVariants,
}) => {
  const [activeTab, setActiveTab] = useState<'agents' | 'rag' | 'safety' | 'protocols'>('agents');

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Overview Card */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 border border-indigo-500/30 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-display font-semibold text-white">
                How I build AI features
              </h4>
              <p className="text-xs font-mono text-indigo-300">
                LangGraph · RAG · Guardrails · MCP · OpenAI SDK · Google ADK
              </p>
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed">
          Most demos stop at one prompt glued to an API. In real products the hard parts are grounding answers in the right data, restricting what a tool is allowed to do (like SELECT-only SQL), validating structured output, and handling failures cleanly when the model returns nonsense.
        </p>

        {/* Verified Certifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <a
            href="https://catalog-education.oracle.com/ords/certview/sharebadge?id=7BA8D764E39E938D6DFDD2DCAB8FB79691641BB4172B812392D5A4DDE37483AB"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-3.5 rounded-xl bg-indigo-950/35 border border-indigo-500/30 hover:border-amber-400/60 transition-all flex items-center justify-between gap-3 cursor-pointer"
            title="View verified Oracle Agentic AI badge"
          >
            <div className="flex items-center gap-3">
              <img
                src="/assets/certifications/oracle-agentic-ai.png"
                alt="Oracle Agentic AI Certified Foundations Associate"
                className="w-10 h-10 object-contain shrink-0 rounded-full bg-white/5 p-0.5 border border-amber-500/40 group-hover:scale-105 transition-transform"
              />
              <div>
                <p className="text-[13px] font-medium text-white group-hover:text-amber-300 transition-colors leading-snug">
                  Agentic AI Certified Foundations Associate
                </p>
                <p className="text-[11px] font-mono text-indigo-300">
                  Oracle University · Valid to Oct 2028
                </p>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-amber-400 opacity-75 group-hover:opacity-100 transition-all shrink-0" />
          </a>

          <div className="p-3.5 rounded-xl bg-indigo-950/35 border border-indigo-500/20 flex items-center gap-3">
            <Award className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <p className="text-[13px] font-medium text-white leading-snug">
                OCI Certified Generative AI Professional
              </p>
              <p className="text-[11px] font-mono text-indigo-300">
                Oracle Cloud Infrastructure · Verified
              </p>
            </div>
          </div>
        </div>

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-2 pt-1">
          {[
            'LangGraph',
            'LangChain',
            'Hybrid RAG (BM25 + Vectors)',
            'NeMo Guardrails',
            'OpenAI SDK',
            'MCP',
            'Google ADK',
            'NVIDIA NIM',
            'Chroma / FAISS',
            'Spring AI',
          ].map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-xs font-mono bg-indigo-950/40 text-indigo-200 border border-indigo-500/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Topic Tabs */}
      <div className="flex border-b border-white/10 pb-2 gap-2 overflow-x-auto text-[13px] font-mono">
        <button
          onClick={() => setActiveTab('agents')}
          className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'agents'
              ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 font-medium'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Workflow className="w-4 h-4" />
          <span>LangGraph & Agents</span>
        </button>
        <button
          onClick={() => setActiveTab('rag')}
          className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'rag'
              ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 font-medium'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>RAG Retrieval</span>
        </button>
        <button
          onClick={() => setActiveTab('safety')}
          className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'safety'
              ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 font-medium'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>Guardrails</span>
        </button>
        <button
          onClick={() => setActiveTab('protocols')}
          className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            activeTab === 'protocols'
              ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-500/40 font-medium'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>MCP & SDKs</span>
        </button>
      </div>

      {/* Tab 1: Agents */}
      {activeTab === 'agents' && (
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 border border-white/10 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300">
              <Workflow className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-display font-semibold text-white">
                Stateful agent graphs with LangGraph
              </h4>
              <p className="text-xs font-mono text-indigo-300">
                Routing · Retries · Checkpoints
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Conditional graphs over rigid chains:</strong> Splitting lookup, SQL/tool generation, validation, and synthesis into separate nodes makes it clear which step failed instead of debugging one giant prompt.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Bounded retry loops:</strong> When a SQL check or tool call returns an error, the error message goes back into a fix node with a hard retry cap so it never spins forever.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Human approval before side effects:</strong> Checkpoint pauses let a person confirm anything that writes data or triggers an external action.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Spring AI for log analysis:</strong> Used Spring AI with read-only log queries at Salescode AI so engineers can ask what broke in a time range and get a concise summary.
              </div>
            </li>
          </ul>
        </motion.div>
      )}

      {/* Tab 2: RAG */}
      {activeTab === 'rag' && (
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 border border-white/10 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-display font-semibold text-white">
                Retrieval pipelines that stay relevant
              </h4>
              <p className="text-xs font-mono text-cyan-300">
                BM25 + Embeddings · RRF · Re-ranking
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Hybrid search (dense + keyword):</strong> Vector search misses exact error codes and column names; BM25 catches them. Combining both with Reciprocal Rank Fusion gives better recall for technical docs.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Parent-document chunking:</strong> Index small chunks so matching is sharp, then pass the surrounding section to the model so context does not get chopped off.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Re-ranking before generation:</strong> Narrowing candidates with a cross-encoder drops noisy chunks so the prompt stays smaller and cheaper.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Vector stores:</strong> Worked with Chroma, FAISS, and PostgreSQL with{' '}
                <code className="text-cyan-300 bg-cyan-950/40 px-1.5 py-0.5 rounded text-xs">pgvector</code>{' '}
                depending on whether the app needed local prototyping or relational filters.
              </div>
            </li>
          </ul>
        </motion.div>
      )}

      {/* Tab 3: Safety */}
      {activeTab === 'safety' && (
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 border border-white/10 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-display font-semibold text-white">
                Guardrails and input/output checks
              </h4>
              <p className="text-xs font-mono text-amber-300">
                Read-only SQL · Schema validation · PII filtering
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Enforce permissions outside the prompt:</strong> Telling an LLM &ldquo;only write SELECT&rdquo; is not security. In NL2SQL and Log Investigation, a validation layer parses and rejects any mutating statement before it touches the database.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Input filtering & PII redaction:</strong> Screen prompts for obvious injection patterns and redact sensitive fields before sending payloads to external models.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Typed JSON outputs:</strong> Validate model responses with Pydantic schemas so downstream services fail loudly instead of parsing broken strings.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Ground-truth checks:</strong> Cross-check claims against retrieved snippets and prefer returning &ldquo;not found in context&rdquo; over guessing.
              </div>
            </li>
          </ul>
        </motion.div>
      )}

      {/* Tab 4: Protocols */}
      {activeTab === 'protocols' && (
        <motion.div
          variants={itemVariants}
          className="glass-card p-6 border border-white/10 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-300">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-display font-semibold text-white">
                MCP and tool-calling SDKs
              </h4>
              <p className="text-xs font-mono text-purple-300">
                MCP · OpenAI SDK · Google ADK · NVIDIA NIM
              </p>
            </div>
          </div>

          <ul className="space-y-3 text-sm text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Model Context Protocol (MCP):</strong> Exposing database queries and APIs behind small MCP servers lets you swap models without rewriting every integration.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">OpenAI SDK function calling:</strong> Used typed{' '}
                <code className="text-purple-300 bg-purple-950/40 px-1.5 py-0.5 rounded text-xs">tools</code> and{' '}
                <code className="text-purple-300 bg-purple-950/40 px-1.5 py-0.5 rounded text-xs">json_schema</code>{' '}
                responses with streaming so UI state updates as results come back.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">Google ADK:</strong> Built multi-turn agent prototypes with schema declarations and search grounding as part of Oracle Agentic AI prep.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-1" />
              <div>
                <strong className="text-white font-medium">NVIDIA NIM:</strong> Used NIM endpoints in NL2SQL for fast hosted inference behind a FastAPI service.
              </div>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
};
