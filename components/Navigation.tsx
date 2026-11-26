"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Home, FolderOpen, Cpu, BookOpen, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useActiveSection } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "background", label: "Background", icon: BookOpen },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

type NavId = (typeof NAV_ITEMS)[number]["id"];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as Window & { __lenis?: { scrollTo: (el: HTMLElement, opts: object) => void } }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: -80, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function ThemeToggle({ size = "default" }: { size?: "default" | "sm" }) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative rounded-full focus-ring flex items-center justify-center transition-colors",
        size === "sm"
          ? "w-9 h-9 glass-chrome"
          : "w-9 h-9 hover:bg-white/10 dark:hover:bg-white/10"
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <Sun size={16} strokeWidth={1.75} className="text-[var(--text-secondary)]" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <Moon size={16} strokeWidth={1.75} className="text-[var(--text-secondary)]" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

// Desktop floating pill nav
function DesktopNav({ active }: { active: NavId | string }) {
  const [scrolled, setScrolled] = useState(false);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Slide the indicator to the active item
  useEffect(() => {
    const btn = itemRefs.current.get(active);
    const indicator = indicatorRef.current;
    if (!btn || !indicator) return;
    const parentRect = btn.closest("nav")?.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    if (!parentRect) return;
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${btnRect.left - parentRect.left}px)`;
  }, [active]);

  return (
    <div className="hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className={cn(
          "glass-chrome relative flex items-center gap-1 px-2 py-1.5 rounded-full transition-all duration-300",
          scrolled && "shadow-lg"
        )}
        aria-label="Main navigation"
        role="navigation"
      >
        {/* Sliding indicator */}
        <div
          ref={indicatorRef}
          className="absolute left-0 top-1 bottom-1 rounded-full transition-all duration-300 ease-spring pointer-events-none"
          style={{
            background: "var(--accent)",
            opacity: 0.15,
          }}
          aria-hidden="true"
        />

        {NAV_ITEMS.map(({ id, label }) => (
          <button
            key={id}
            ref={(el) => { if (el) itemRefs.current.set(id, el); }}
            onClick={() => scrollToSection(id)}
            className={cn(
              "relative z-10 px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 focus-ring",
              active === id
                ? "text-[var(--accent)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
            aria-current={active === id ? "page" : undefined}
          >
            {label}
          </button>
        ))}

        <div className="w-px h-5 bg-[var(--glass-border)] mx-1" aria-hidden="true" />
        <ThemeToggle />
      </motion.nav>
    </div>
  );
}

// Mobile dock at bottom
function MobileDock({ active }: { active: NavId | string }) {
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-50"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <motion.nav
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="glass-chrome mx-3 mb-3 flex items-center justify-around rounded-2xl px-2 py-2"
        aria-label="Main navigation"
        role="navigation"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className={cn(
              "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-[44px] min-h-[44px] focus-ring",
              active === id
                ? "text-[var(--accent)]"
                : "text-[var(--text-secondary)]"
            )}
            aria-current={active === id ? "page" : undefined}
            aria-label={label}
          >
            <Icon size={20} strokeWidth={1.75} />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        ))}
      </motion.nav>
    </div>
  );
}

// Small floating theme toggle for mobile (top-right)
function MobileThemeFloat() {
  return (
    <div className="md:hidden fixed top-4 right-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.9 }}
      >
        <ThemeToggle size="sm" />
      </motion.div>
    </div>
  );
}

export default function Navigation() {
  const active = useActiveSection(NAV_ITEMS.map((n) => n.id));

  return (
    <>
      <DesktopNav active={active} />
      <MobileDock active={active} />
      <MobileThemeFloat />
    </>
  );
}
