"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface NarrativeBlock {
  label: string;
  title: string;
  description: string;
  tags: string[];
  cardTitle: string;
  cardItems: string[];
  avatars: string[];
  metric: string;
}

const blocks: NarrativeBlock[] = [
  {
    label: "VERIFY",
    title: "One verification, zero friction",
    description:
      "Complete a single, secure identity check. Chrono extracts only your age range and discards your raw documents. You never have to repeat the process — one verification covers every connected app.",
    tags: ["End-to-end encrypted", "ID auto-scan", "60-second flow"],
    cardTitle: "Verification Flow",
    cardItems: ["Upload ID securely", "AI age extraction", "Band assignment", "Document discarded"],
    avatars: ["WC", "SK", "MT"],
    metric: "500K+ verified",
  },
  {
    label: "CONNECT",
    title: "Link your apps in seconds",
    description:
      "Browse the app directory, tap connect, and your age band is shared instantly. Each app only sees a simple label like '18-21' — never your birthday, name, or ID photo.",
    tags: ["Instant linking", "Granular permissions", "Batch connect"],
    cardTitle: "Connected Apps",
    cardItems: ["Twitch — 18-21", "GameHub — 18-21", "ArcadeX — 18-21", "StreamVault — 18-21"],
    avatars: ["PR", "JL", "AN"],
    metric: "200+ platforms",
  },
  {
    label: "CONTROL",
    title: "Your data, your rules",
    description:
      "Every connection lives in your dashboard. See exactly which apps access your band, when they last checked, and revoke any of them with a single click. Chrono puts you in the driver's seat.",
    tags: ["Real-time audit log", "One-click revoke", "Data export"],
    cardTitle: "Access Log",
    cardItems: ["Twitch checked band — 2h ago", "GameHub checked band — 1d ago", "ArcadeX — Revoked"],
    avatars: ["DK", "RM", "TL"],
    metric: "100% transparent",
  },
];

function NarrativeBlockComponent({ block, index }: { block: NarrativeBlock; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isReversed = index % 2 !== 0;

  return (
    <motion.div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        isReversed ? "lg:[direction:rtl]" : ""
      }`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Text Side */}
      <div className={isReversed ? "lg:[direction:ltr]" : ""}>
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          {block.label}
        </span>

        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight mb-4">
          {block.title}
        </h3>

        <p className="text-lg text-neutral-500 leading-relaxed mb-6">
          {block.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {block.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-lg bg-neutral-50 border border-neutral-200 text-sm text-neutral-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-900 hover:text-neutral-600 group"
        >
          Learn how it works
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Visual Side */}
      <div className={isReversed ? "lg:[direction:ltr]" : ""}>
        <motion.div
          className="rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="h-1.5 bg-indigo-500" />
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
                {block.cardTitle}
              </span>
            </div>

            <div className="space-y-2 mb-5">
              {block.cardItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-lg bg-neutral-50 border border-neutral-100"
                >
                  <div className="w-2 h-2 rounded-full bg-neutral-300 flex-shrink-0" />
                  <span className="text-sm text-neutral-600">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
              <div className="flex -space-x-2">
                {block.avatars.map((initials) => (
                  <div
                    key={initials}
                    className="w-7 h-7 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center text-[9px] font-bold text-indigo-600"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <span className="text-xs font-medium text-neutral-400">{block.metric}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

const NarrativeSection: React.FC = () => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24" style={{ backgroundColor: "var(--color-bg-subtle)" }}>
      <div className="absolute inset-0 grid-background opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          ref={headerRef}
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            How Chrono{" "}
            <span className="headline-serif italic font-normal">actually works</span>
          </h2>
          <p className="text-lg text-neutral-500 leading-relaxed mt-4 max-w-2xl mx-auto">
            Three steps to take back control of your age data across the internet.
          </p>
        </motion.div>

        {/* Narrative Blocks */}
        <div className="space-y-24">
          {blocks.map((block, i) => (
            <NarrativeBlockComponent key={block.label} block={block} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NarrativeSection;
