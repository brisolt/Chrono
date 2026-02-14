"use client";

import React, { forwardRef, useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Card3D from "./Card3D";

/* ── TypeWriter ── */
interface TypeWriterProps {
  topics: string[];
  isFocused: boolean;
}

function TypeWriter({ topics, isFocused }: TypeWriterProps) {
  const [text, setText] = useState("");
  const [topicIndex, setTopicIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (isFocused) return;

    const current = topics[topicIndex];

    if (!isDeleting && text === current) {
      const timeout = setTimeout(() => setIsDeleting(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && text === "") {
      setIsDeleting(false);
      setTopicIndex((prev) => (prev + 1) % topics.length);
      return;
    }

    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, topicIndex, topics, isFocused]);

  if (isFocused) return null;

  return (
    <span className="text-neutral-400 pointer-events-none">
      {text}
      <span className="typing-cursor" />
    </span>
  );
}

/* ── TrySection ── */
const TrySection = forwardRef<HTMLElement>((_, ref) => {
  const [focused, setFocused] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const topics = [
    "Connect Twitch to my age band",
    "Verify my age for ArcadeX",
    "Check which apps see my data",
    "Revoke access for GameHub",
  ];

  const bulletItems = [
    "No raw personal data shared",
    "Connect or disconnect anytime",
    "Full visibility into every access",
    "Works with 500+ platforms",
  ];

  const cardData = [
    {
      title: "Age Bands",
      items: ["Under 13", "13-17", "18-21", "21-35", "40+"],
      rotate: -6,
      x: -20,
      y: -20,
      z: 30,
    },
    {
      title: "Connected",
      items: ["Twitch — Active", "GameHub — Active", "ArcadeX — Revoked"],
      rotate: 3,
      x: 30,
      y: 10,
      z: 20,
    },
    {
      title: "Activity",
      items: ["Linked Twitch", "Verified age band", "Revoked ArcadeX"],
      rotate: -10,
      x: -10,
      y: 40,
      z: 10,
    },
  ];

  return (
    <section
      ref={(node) => {
        (sectionRef as React.MutableRefObject<HTMLElement | null>).current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
      }}
      id="how-it-works"
      className="relative py-24"
    >
      <div className="absolute inset-0 grid-background opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="landing-badge mb-6">
              <span className="badge-dot" />
              Try it yourself
            </div>

            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
              Control starts with{" "}
              <span className="headline-serif italic font-normal">a single tap</span>
            </h2>

            <p className="text-lg text-neutral-500 leading-relaxed mb-8">
              Connect your favorite apps, manage who sees your age band, and revoke access whenever you want. Simple, transparent, and private.
            </p>

            {/* Bullet List */}
            <div className="space-y-3 mb-8">
              {bulletItems.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-neutral-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className={`relative rounded-xl transition-shadow ${focused ? "shadow-[0_0_0_3px_rgba(99,102,241,0.15)]" : ""}`}>
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => {
                    if (!inputValue) setFocused(false);
                  }}
                  className="w-full h-14 pl-5 pr-14 rounded-xl border border-neutral-300 bg-white text-sm text-neutral-900 focus:outline-none focus:border-indigo-400 transition-colors"
                  placeholder=""
                />
                {!inputValue && (
                  <div className="absolute inset-0 flex items-center pl-5 pointer-events-none text-sm">
                    <TypeWriter topics={topics} isFocused={focused} />
                  </div>
                )}
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-neutral-900 text-white flex items-center justify-center hover:bg-neutral-800 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
              <AnimatePresence>
                {focused && (
                  <motion.p
                    className="text-xs text-neutral-400 mt-2 pl-1"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                  >
                    Press Enter to connect an app
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right Column — Card Stack */}
          <motion.div
            className="relative h-[400px] hidden lg:flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {cardData.map((card, i) => (
              <motion.div
                key={card.title}
                className="absolute"
                style={{ zIndex: card.z }}
                initial={{ opacity: 0, rotate: 0, x: 0, y: 0 }}
                animate={
                  isInView
                    ? { opacity: 1, rotate: card.rotate, x: card.x, y: card.y }
                    : {}
                }
                transition={{ duration: 0.7, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ rotate: 0, scale: 1.05, zIndex: 40 }}
              >
                <Card3D title={card.title} items={card.items} delay={0.5 + i * 0.15} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
});

TrySection.displayName = "TrySection";

export default TrySection;
