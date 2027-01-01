'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Command, Sparkles, Square, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { suggestions, type PortfolioAction, type Turn } from '../../lib/ai/actions';
import { demoReply } from '../../lib/ai/demo';
import { requestAnswer } from '../../lib/ai/stream';
import styles from './CommandBar.module.css';

interface CommandBarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAction: (action: PortfolioAction) => void;
}

type Exchange = Turn & { source: 'Demo' | 'AI' | 'AI unavailable · Demo' };

export default function CommandBar({ open, onOpenChange, onAction }: CommandBarProps) {
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const request = useRef<AbortController | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<Exchange[]>([]);
  const [preview, setPreview] = useState<Exchange>();
  const [active, setActive] = useState<Turn>();
  const reduced = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/chat', { signal: controller.signal, cache: 'no-store', priority: 'low' })
      .then(response => response.json())
      .then(info => setEnabled(info.enabled === true))
      .catch(() => { /* Offline visits keep the local commands. */ });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!open) {
      input.current?.blur();
      return;
    }
    const focused = document.activeElement;
    opener.current = focused instanceof HTMLElement && !root.current?.contains(focused) ? focused : null;
    input.current?.focus({ preventScroll: true });
    // Mobile browsers can shrink the visual viewport without moving fixed controls.
    const viewport = window.visualViewport;
    const dock = root.current;
    const position = () => {
      if (!viewport || viewport.scale !== 1) return;
      const keyboard = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
      dock?.style.setProperty('--keyboard', `${keyboard}px`);
      dock?.style.setProperty('--visible-height', `${viewport.height}px`);
    };
    position();
    viewport?.addEventListener('resize', position);
    viewport?.addEventListener('scroll', position);
    return () => {
      request.current?.abort();
      viewport?.removeEventListener('resize', position);
      viewport?.removeEventListener('scroll', position);
      dock?.style.removeProperty('--keyboard');
      dock?.style.removeProperty('--visible-height');
    };
  }, [open]);

  useEffect(() => {
    if (!open && !preview) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        setPreview(undefined);
        if (open) onOpenChange(false);
      }
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open, onOpenChange, preview]);

  useEffect(() => {
    if (!preview) return;
    const timer = window.setTimeout(() => setPreview(undefined), 9500);
    return () => window.clearTimeout(timer);
  }, [preview]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [open, turns, active]);

  function expand() {
    setPreview(undefined);
    if (!open) onOpenChange(true);
    else input.current?.focus();
  }

  async function submit(value: string) {
    const question = value.trim();
    if (request.current) return;
    if (!question) return expand();
    setDraft('');
    setPreview(undefined);
    const local = demoReply(question, turns.at(-1)?.action);
    let turn: Exchange = { question, ...local, source: 'Demo' };
    if (enabled) {
      const controller = new AbortController();
      request.current = controller;
      setActive({ question, text: '' });
      try {
        const answer = await requestAnswer(question, turns, controller.signal, text => setActive({ question, text }));
        turn = { question, ...answer, source: 'AI' };
      } catch {
        turn.source = 'AI unavailable · Demo';
      } finally {
        request.current = null;
        setActive(undefined);
      }
      if (controller.signal.aborted) return;
    }
    setTurns(previous => [...previous.slice(-11), turn]);
    if (turn.action) {
      onOpenChange(false);
      if (turn.action !== 'rebuild') setPreview(turn);
      onAction(turn.action);
    } else {
      input.current?.focus();
    }
  }

  const transition = { duration: reduced ? 0 : 0.16 };
  return (
    <div
      className={`command-dock ${styles.dock}`}
      ref={root}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          onOpenChange(false);
          setPreview(undefined);
          if (open) opener.current?.focus({ preventScroll: true });
        }
      }}
      onBlur={event => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) onOpenChange(false);
      }}
    >
      <form
        className={styles.bar}
        onClick={event => { if (!(event.target as HTMLElement).closest('button')) expand(); }}
        onSubmit={event => { event.preventDefault(); void submit(draft); }}
      >
        <Sparkles size={19} className={styles.spark} aria-hidden />
        <input
          ref={input}
          type="text"
          aria-label="Ask anything about Rudra"
          aria-keyshortcuts="Control+k Meta+k"
          aria-controls={open ? 'rudra-commands' : undefined}
          autoComplete="off"
          placeholder="Ask anything about Rudra..."
          maxLength={600}
          value={draft}
          onChange={event => setDraft(event.target.value)}
          onFocus={() => { if (!open) expand(); }}
        />
        {!open && <kbd aria-hidden><Command size={12} /> K</kbd>}
        {active ? (
          <button type="button" className={styles.send} onClick={() => request.current?.abort()} aria-label="Stop response">
            <Square size={13} fill="currentColor" />
          </button>
        ) : (
          <button type="submit" className={styles.send} aria-label={draft.trim() ? 'Send question' : 'Open commands'}>
            <ArrowUp size={19} strokeWidth={2.3} />
          </button>
        )}
      </form>
      <AnimatePresence mode="popLayout">
        {open ? (
          <motion.section
            key="commands" className={styles.panel} id="rudra-commands" aria-label="Portfolio assistant"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={transition}
          >
            <header className={styles.header}>
              <strong>Ask RudraOS</strong>
              <span>{enabled ? 'AI · OpenAI' : 'Demo · Local data'}</span>
              {turns.length > 0 && !active && <button onClick={() => setTurns([])}>Clear</button>}
              <button aria-label="Close assistant" onClick={() => onOpenChange(false)}><X size={16} /></button>
            </header>
            <div ref={log} className={styles.log}>
              <div className={styles.prompts}>
                {suggestions.map(question => (
                  <button key={question} disabled={Boolean(active)} onClick={() => void submit(question)}>
                    {question}<ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
              {turns.map((turn, index) => (
                <div className={styles.exchange} key={index}>
                  <b>{turn.question}</b><p>{turn.text}</p><small>{turn.source}</small>
                </div>
              ))}
              {active && (
                <div className={styles.exchange}>
                  <b>{active.question}</b><p>{active.text || 'Checking the portfolio…'}</p>
                </div>
              )}
            </div>
            <span className="sr-only" role="status">{active ? 'Generating answer' : turns.at(-1)?.text}</span>
          </motion.section>
        ) : preview && (
          <motion.div
            key="preview" className={styles.preview} role="status"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={transition}
          >
            <button onClick={expand}><small>{preview.source}</small><span>{preview.text}</span></button>
            <button onClick={() => setPreview(undefined)} aria-label="Dismiss response"><X size={16} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
