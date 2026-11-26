"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  FolderOpen,
  Cpu,
  BookOpen,
  Mail,
  Moon,
  Sun,
  Copy,
  Github,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { identity, projects } from "@/data/portfolio";
import { useCopyToClipboard } from "@/lib/hooks";
import { cn } from "@/lib/cn";

interface CommandItem {
  id: string;
  label: string;
  group: string;
  icon: React.ElementType;
  action: () => void;
  keywords?: string[];
}

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as Window & { __lenis?: { scrollTo: (el: HTMLElement, opts: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { copy } = useCopyToClipboard(identity.email);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelected(0);
  }, []);

  const commands: CommandItem[] = [
    {
      id: "nav-home",
      label: "Go to Home",
      group: "Navigation",
      icon: Home,
      action: () => { close(); setTimeout(() => scrollTo("home"), 100); },
    },
    {
      id: "nav-projects",
      label: "Go to Projects",
      group: "Navigation",
      icon: FolderOpen,
      action: () => { close(); setTimeout(() => scrollTo("projects"), 100); },
    },
    {
      id: "nav-skills",
      label: "Go to Skills",
      group: "Navigation",
      icon: Cpu,
      action: () => { close(); setTimeout(() => scrollTo("skills"), 100); },
    },
    {
      id: "nav-background",
      label: "Go to Background",
      group: "Navigation",
      icon: BookOpen,
      action: () => { close(); setTimeout(() => scrollTo("background"), 100); },
    },
    {
      id: "nav-contact",
      label: "Go to Contact",
      group: "Navigation",
      icon: Mail,
      action: () => { close(); setTimeout(() => scrollTo("contact"), 100); },
    },
    ...projects.map((p) => ({
      id: `project-${p.slug}`,
      label: `Open ${p.name}`,
      group: "Projects",
      icon: FolderOpen,
      action: () => {
        close();
        setTimeout(() => {
          scrollTo("projects");
          setTimeout(() => {
            const btn = document.querySelector(`[data-project-trigger="${p.slug}"]`) as HTMLButtonElement;
            btn?.click();
          }, 800);
        }, 100);
      },
      keywords: p.stack,
    })),
    {
      id: "theme-toggle",
      label: resolvedTheme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      group: "Actions",
      icon: resolvedTheme === "dark" ? Sun : Moon,
      action: () => { setTheme(resolvedTheme === "dark" ? "light" : "dark"); close(); },
    },
    {
      id: "copy-email",
      label: "Copy email address",
      group: "Actions",
      icon: Copy,
      action: () => { copy(); close(); },
    },
    {
      id: "email-me",
      label: "Email me",
      group: "Actions",
      icon: Mail,
      action: () => { window.location.href = `mailto:${identity.email}`; close(); },
    },
    ...(identity.github ? [{
      id: "open-github",
      label: "Open GitHub",
      group: "Links",
      icon: Github,
      action: () => { window.open(identity.github, "_blank"); close(); },
    }] : []),
  ];

  const filtered = query.trim()
    ? commands.filter((c) => {
        const q = query.toLowerCase();
        return (
          c.label.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q) ||
          c.keywords?.some((k) => k.toLowerCase().includes(q))
        );
      })
    : commands;

  // Group the filtered list
  const groups = filtered.reduce<Record<string, CommandItem[]>>((acc, cmd) => {
    if (!acc[cmd.group]) acc[cmd.group] = [];
    acc[cmd.group].push(cmd);
    return acc;
  }, {});

  // Flat index for keyboard nav
  const flatList = filtered;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setSelected(0);
      }
      if (!open) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((v) => (v + 1) % flatList.length);
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((v) => (v - 1 + flatList.length) % flatList.length);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        flatList[selected]?.action();
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, flatList, selected, close]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[15dvh]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 overlay-backdrop" style={{ background: "rgba(0,0,0,0.5)" }} />

        {/* Panel */}
        <motion.div
          className="relative z-10 w-full max-w-lg glass-chrome rounded-[24px] overflow-hidden"
          initial={{ opacity: 0, y: -16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--glass-border)]">
            <Search size={16} strokeWidth={1.75} className="text-[var(--text-secondary)] shrink-0" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls="command-list"
              aria-activedescendant={flatList[selected] ? `cmd-${flatList[selected].id}` : undefined}
              placeholder="Search commands…"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
              className="flex-1 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] text-sm outline-none"
            />
            <button
              onClick={close}
              aria-label="Close command palette"
              className="shrink-0 w-7 h-7 rounded-lg glass-chip flex items-center justify-center hover:text-[var(--text-primary)] transition-colors focus-ring"
            >
              <X size={12} strokeWidth={2} />
            </button>
          </div>

          {/* Results */}
          <div
            id="command-list"
            role="listbox"
            aria-label="Commands"
            className="max-h-80 overflow-y-auto py-2"
            data-lenis-prevent
          >
            {filtered.length === 0 ? (
              <p className="text-center text-sm text-[var(--text-tertiary)] py-8">No commands found</p>
            ) : (
              Object.entries(groups).map(([groupName, items]) => (
                <div key={groupName}>
                  <div className="px-4 py-1.5 text-[11px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">
                    {groupName}
                  </div>
                  {items.map((cmd) => {
                    const idx = flatList.indexOf(cmd);
                    return (
                      <button
                        key={cmd.id}
                        id={`cmd-${cmd.id}`}
                        role="option"
                        aria-selected={idx === selected}
                        onClick={cmd.action}
                        onMouseEnter={() => setSelected(idx)}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors",
                          idx === selected
                            ? "bg-[rgba(10,132,255,0.12)] text-[var(--accent)]"
                            : "text-[var(--text-secondary)] hover:bg-[var(--glass-chip-bg)]"
                        )}
                      >
                        <cmd.icon size={15} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />
                        {cmd.label}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Footer hint */}
          <div className="px-4 py-2.5 border-t border-[var(--glass-border)] flex items-center gap-3 text-[11px] text-[var(--text-tertiary)]">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
