"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Copy, Check, Github, Linkedin, Code2, MapPin } from "lucide-react";
import { identity } from "@/data/portfolio";
import { useCopyToClipboard } from "@/lib/hooks";
import { cn } from "@/lib/cn";

const EASE = [0.32, 0.72, 0, 1] as const;

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
}) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex items-center justify-center w-10 h-10 rounded-full glass-chip hover:text-[var(--accent)] transition-colors focus-ring"
    >
      <Icon size={18} strokeWidth={1.75} />
    </a>
  );
}

export default function ContactSection() {
  const { copied, copy } = useCopyToClipboard(identity.email);
  const [toastVisible, setToastVisible] = useState(false);

  const handleCopy = async () => {
    await copy();
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative z-10 px-4 md:px-8 py-[var(--section-gap)]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <h2 id="contact-heading" className="section-heading mb-4">
            Get in touch
          </h2>
          <p className="text-[var(--text-secondary)] text-lg mb-10 max-w-xl">
            I&rsquo;m looking for backend and systems internships. Drop me a line and I&rsquo;ll reply within a day.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 mb-10">
            <a href={`mailto:${identity.email}`} className="btn-primary gap-2">
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              Email me
            </a>

            <button
              onClick={handleCopy}
              className="btn-secondary gap-2 relative"
              aria-label={copied ? "Email address copied to clipboard" : "Copy email address to clipboard"}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Check size={15} strokeWidth={1.75} className="text-[#30D158]" aria-hidden="true" />
                    Email address copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Copy size={15} strokeWidth={1.75} aria-hidden="true" />
                    Copy email address
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3 flex-wrap">
            <SocialLink href={identity.github} label="GitHub" icon={Github} />
            <SocialLink href={identity.linkedin} label="LinkedIn" icon={Linkedin} />
            <SocialLink href={identity.leetcode} label="LeetCode" icon={Code2} />

            <div className="flex items-center gap-1.5 text-sm text-[var(--text-tertiary)] ml-2">
              <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
              {identity.location}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toast notification */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 glass-chrome rounded-full px-5 py-2.5 flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <Check size={14} className="text-[#30D158]" strokeWidth={1.75} aria-hidden="true" />
            Email address copied
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
