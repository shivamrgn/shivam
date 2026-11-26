"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MemoryStick, HardDrive, Terminal, ToggleLeft, ToggleRight, Zap, RotateCcw, Skull } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/cn";

// ── Types ──────────────────────────────────────────────────────────────────────

interface MemEntry {
  key: string;
  value: string;
}

interface WalEntry {
  key: string;
  value: string;
  seq: number;
}

interface SSTable {
  id: number;
  entries: MemEntry[];
}

interface LogEntry {
  id: number;
  text: string;
  type: "write" | "flush" | "kill" | "recover" | "warn" | "info";
}

// ── State machine ──────────────────────────────────────────────────────────────

const FLUSH_EVERY = 5;

function makeValue(key: string): string {
  const names: Record<string, string> = {
    "user:1": '"alice"',
    "user:2": '"bob"',
    "user:3": '"carol"',
    "user:4": '"dave"',
    "user:5": '"eve"',
    "user:6": '"frank"',
    "user:7": '"grace"',
    "user:8": '"henry"',
    "user:9": '"iris"',
    "user:10": '"james"',
  };
  const n = key.split(":")[1];
  return names[key] ?? `"user_${n}"`;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function Chip({ children, color = "default" }: { children: React.ReactNode; color?: "green" | "red" | "blue" | "default" }) {
  const colors = {
    default: "bg-[var(--glass-chip-bg)] text-[var(--text-secondary)] border-[var(--glass-border)]",
    green: "bg-[rgba(48,209,88,0.12)] text-[#30D158] border-[rgba(48,209,88,0.25)]",
    red: "bg-[rgba(255,69,58,0.12)] text-[#FF453A] border-[rgba(255,69,58,0.25)]",
    blue: "bg-[rgba(10,132,255,0.12)] text-[var(--accent)] border-[rgba(10,132,255,0.25)]",
  };
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded text-xs font-mono border", colors[color])}>
      {children}
    </span>
  );
}

function MemTable({ entries, flash }: { entries: MemEntry[]; flash: "kill" | "recover" | null }) {
  return (
    <div
      className={cn(
        "flex-1 rounded-2xl border border-[var(--glass-border)] p-4 min-h-[160px] transition-colors duration-500",
        flash === "kill" && "animate-flash-red",
        flash === "recover" && "animate-flash-green"
      )}
      style={{ background: "rgba(255,255,255,0.03)" }}
    >
      <div className="flex items-center gap-2 mb-3">
        <MemoryStick size={14} strokeWidth={1.75} className="text-[var(--text-secondary)]" aria-hidden="true" />
        <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">MemTable</span>
        {entries.length > 0 && (
          <span className="ml-auto text-xs text-[var(--text-tertiary)]">{entries.length} entries</span>
        )}
      </div>
      {entries.length === 0 ? (
        <p className="text-xs text-[var(--text-tertiary)] font-mono italic">empty</p>
      ) : (
        <ul className="space-y-1">
          <AnimatePresence>
            {entries.map((e) => (
              <motion.li
                key={e.key}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-2 text-xs font-mono"
              >
                <Chip color="blue">{e.key}</Chip>
                <span className="text-[var(--text-secondary)]">→</span>
                <span className="text-[var(--text-primary)]">{e.value}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

function DiskPanel({ wal, sstables }: { wal: WalEntry[]; sstables: SSTable[] }) {
  return (
    <div className="flex-1 flex flex-col gap-3">
      {/* WAL */}
      <div
        className="rounded-2xl border border-[var(--glass-border)] p-4 min-h-[100px]"
        style={{ background: "rgba(255,255,255,0.03)" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <HardDrive size={14} strokeWidth={1.75} className="text-[var(--text-secondary)]" aria-hidden="true" />
          <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Write-ahead Log</span>
          {wal.length > 0 && (
            <span className="ml-auto text-xs text-[var(--text-tertiary)]">{wal.length} entries</span>
          )}
        </div>
        {wal.length === 0 ? (
          <p className="text-xs text-[var(--text-tertiary)] font-mono italic">empty</p>
        ) : (
          <ul className="space-y-0.5 max-h-28 overflow-y-auto" data-lenis-prevent>
            <AnimatePresence>
              {wal.map((e) => (
                <motion.li
                  key={e.seq}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs font-mono text-[var(--text-secondary)]"
                >
                  <span className="text-[var(--text-tertiary)]">#{e.seq} </span>
                  SET {e.key} {e.value}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      {/* SSTables */}
      {sstables.length > 0 && (
        <div
          className="rounded-2xl border border-[var(--glass-border)] p-4"
          style={{ background: "rgba(255,255,255,0.03)" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">SSTables</span>
            <Chip color="green">{sstables.length} immutable</Chip>
          </div>
          <ul className="space-y-1">
            {sstables.map((sst) => (
              <li key={sst.id} className="text-xs font-mono text-[var(--text-secondary)]">
                sst-{sst.id.toString().padStart(4, "0")}.sst — {sst.entries.length} keys
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ── Main demo ──────────────────────────────────────────────────────────────────

export default function CrashDemo() {
  const reduced = usePrefersReducedMotion();

  const [memTable, setMemTable] = useState<MemEntry[]>([]);
  const [wal, setWal] = useState<WalEntry[]>([]);
  const [sstables, setSstables] = useState<SSTable[]>([]);
  const [walEnabled, setWalEnabled] = useState(true);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [flash, setFlash] = useState<"kill" | "recover" | null>(null);
  const [recovering, setRecovering] = useState(false);
  const [killed, setKilled] = useState(false);

  const seqRef = useRef(0);
  const writeCountRef = useRef(0);
  const sstIdRef = useRef(0);
  const logIdRef = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);

  const addLog = useCallback((text: string, type: LogEntry["type"]) => {
    const id = ++logIdRef.current;
    setLog((prev) => [...prev.slice(-40), { id, text, type }]);
    setTimeout(() => {
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }, 50);
  }, []);

  const handleWrite = useCallback(() => {
    if (recovering) return;

    const nextKey = `user:${writeCountRef.current + 1}`;
    const val = makeValue(nextKey);
    const seq = ++seqRef.current;
    writeCountRef.current += 1;

    if (walEnabled) {
      setWal((prev) => [...prev, { key: nextKey, value: val, seq }]);
      addLog(`Appended to WAL: SET ${nextKey} ${val}`, "write");
    }

    setMemTable((prev) => {
      const updated = [...prev, { key: nextKey, value: val }];
      addLog(`Wrote ${nextKey} → ${val} to MemTable`, "write");

      // Flush every FLUSH_EVERY writes
      if (updated.length >= FLUSH_EVERY) {
        const sstId = ++sstIdRef.current;
        setSstables((s) => [...s, { id: sstId, entries: updated }]);
        setWal([]);
        seqRef.current = 0;
        addLog(
          `MemTable full — flushed to sst-${sstId.toString().padStart(4, "0")}.sst, WAL trimmed`,
          "flush"
        );
        setKilled(false);
        return [];
      }
      return updated;
    });
  }, [walEnabled, recovering, addLog]);

  const handleKill = useCallback(() => {
    if (recovering) return;

    setFlash("kill");
    setKilled(true);
    setTimeout(() => setFlash(null), 700);

    setMemTable([]);
    addLog("▶ SIGKILL — process killed. Memory lost.", "kill");

    if (!walEnabled) {
      const lostCount = writeCountRef.current % FLUSH_EVERY;
      if (lostCount > 0) {
        addLog(
          `WAL was disabled — ${lostCount} unflushed write${lostCount !== 1 ? "s" : ""} lost.`,
          "warn"
        );
        writeCountRef.current -= lostCount;
      }
    } else {
      addLog("WAL intact on disk — run Recover to replay.", "info");
    }
  }, [walEnabled, recovering, addLog]);

  const handleRecover = useCallback(async () => {
    if (!killed || recovering) return;
    setRecovering(true);

    if (!walEnabled || wal.length === 0) {
      addLog("Nothing in WAL to replay. Memory stays empty.", "warn");
      setRecovering(false);
      setKilled(false);
      return;
    }

    addLog("▶ Recovery started — replaying WAL into MemTable…", "recover");

    // Replay entries one by one with a short delay
    for (let i = 0; i < wal.length; i++) {
      const entry = wal[i];
      await new Promise<void>((resolve) =>
        setTimeout(resolve, reduced ? 0 : 120)
      );
      setMemTable((prev) => [...prev, { key: entry.key, value: entry.value }]);
      addLog(`Replayed: SET ${entry.key} ${entry.value}`, "recover");
    }

    setFlash("recover");
    setTimeout(() => setFlash(null), 700);
    addLog(`Recovery complete — ${wal.length} entry${wal.length !== 1 ? "ies" : ""} restored.`, "recover");
    setRecovering(false);
    setKilled(false);
  }, [wal, walEnabled, killed, recovering, reduced, addLog]);

  const handleReset = useCallback(() => {
    setMemTable([]);
    setWal([]);
    setSstables([]);
    setLog([]);
    setFlash(null);
    setRecovering(false);
    setKilled(false);
    seqRef.current = 0;
    writeCountRef.current = 0;
    sstIdRef.current = 0;
  }, []);

  const logTypeClass: Record<LogEntry["type"], string> = {
    write: "demo-entry-write",
    flush: "demo-entry-flush",
    kill: "demo-entry-kill",
    recover: "demo-entry-recover",
    warn: "demo-entry-warn",
    info: "text-[var(--text-secondary)]",
  };

  return (
    <article
      className="glass-panel rounded-[32px] p-6 md:p-8 relative overflow-hidden"
      aria-labelledby="demo-title"
    >
      {/* Inset highlight */}
      <div
        className="absolute inset-0 rounded-[32px] pointer-events-none"
        style={{ boxShadow: "inset 0 1px 0 var(--glass-highlight)" }}
        aria-hidden="true"
      />

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h2 id="demo-title" className="text-xl font-semibold text-[var(--text-primary)] mb-1" style={{ letterSpacing: "-0.02em" }}>
              Crash recovery, simulated
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Write a few keys, kill the process, and watch the write-ahead log rebuild memory.
            </p>
          </div>

          {/* WAL toggle */}
          <label className="flex items-center gap-2 cursor-pointer select-none shrink-0">
            <span className="text-sm text-[var(--text-secondary)]">Write-ahead log</span>
            <button
              role="switch"
              aria-checked={walEnabled}
              aria-label="Toggle write-ahead log"
              onClick={() => {
                if (recovering) return;
                setWalEnabled((v) => !v);
                addLog(
                  !walEnabled
                    ? "WAL enabled — writes now logged to disk first."
                    : "WAL disabled — writes go to memory only.",
                  "info"
                );
              }}
              className="focus-ring rounded-full"
            >
              {walEnabled ? (
                <ToggleRight size={28} className="text-[var(--accent)]" strokeWidth={1.75} />
              ) : (
                <ToggleLeft size={28} className="text-[var(--text-tertiary)]" strokeWidth={1.75} />
              )}
            </button>
          </label>
        </div>
        {!walEnabled && (
          <p className="mt-2 text-xs font-medium" style={{ color: "var(--danger)" }}>
            WAL off — killing the process will lose all unflushed writes.
          </p>
        )}
      </div>

      {/* Main two-column layout */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <MemTable entries={memTable} flash={flash} />
        <DiskPanel wal={wal} sstables={sstables} />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2 mb-5">
        <button
          onClick={handleWrite}
          disabled={recovering}
          className="btn-primary flex-1 sm:flex-none gap-2 disabled:opacity-50 disabled:pointer-events-none"
        >
          <Zap size={14} strokeWidth={1.75} aria-hidden="true" />
          Write key
        </button>
        <button
          onClick={handleKill}
          disabled={recovering || killed}
          className={cn(
            "flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform active:scale-[0.97] focus-ring disabled:opacity-50 disabled:pointer-events-none",
            "border border-[rgba(255,69,58,0.4)] text-[#FF453A] hover:bg-[rgba(255,69,58,0.08)]",
            "min-h-[44px]"
          )}
          aria-label="Simulate SIGKILL (kills the process)"
        >
          <Skull size={14} strokeWidth={1.75} aria-hidden="true" />
          Kill process
        </button>
        <button
          onClick={handleRecover}
          disabled={!killed || recovering || !walEnabled}
          className={cn(
            "flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform active:scale-[0.97] focus-ring disabled:opacity-50 disabled:pointer-events-none",
            "border border-[rgba(10,132,255,0.4)] text-[var(--accent)] hover:bg-[rgba(10,132,255,0.08)]",
            "min-h-[44px]"
          )}
          aria-label="Recover from WAL (replay log into memory)"
        >
          <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
          {recovering ? "Recovering…" : "Recover"}
        </button>
        <button
          onClick={handleReset}
          className="btn-secondary flex-1 sm:flex-none min-h-[44px]"
          aria-label="Reset demo to initial state"
        >
          Reset
        </button>
      </div>

      {/* Log */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Demo activity log"
        data-lenis-prevent
        className="demo-log rounded-xl border border-[var(--glass-border)] p-4 max-h-36 overflow-y-auto"
        style={{ background: "rgba(0,0,0,0.25)" }}
      >
        {log.length === 0 ? (
          <p className="text-[var(--text-tertiary)] text-xs">
            &gt; Press &ldquo;Write key&rdquo; to begin
          </p>
        ) : (
          log.map((entry) => (
            <p key={entry.id} className={cn("text-xs leading-relaxed", logTypeClass[entry.type])}>
              &gt; {entry.text}
            </p>
          ))
        )}
      </div>

      {/* Footnote */}
      <p className="mt-3 text-[11px] text-[var(--text-tertiary)]">
        An illustration of the design, not a measurement.{" "}
        <a href="#projects" className="underline">See real benchmarks ↓</a>
      </p>
    </article>
  );
}
