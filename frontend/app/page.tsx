"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import TrySection from "@/components/landing/TrySection";
import NarrativeSection from "@/components/landing/NarrativeSection";
import Footer from "@/components/landing/Footer";
import "@/components/landing/Landing.css";

/* ── TestimonialSection (inline) ── */
function TestimonialSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 grid-background opacity-30 pointer-events-none" />
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        style={{ opacity }}
      >
        <svg
          className="w-10 h-10 mx-auto mb-8 text-neutral-200"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <blockquote className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight mb-8">
          Chrono cut our age verification implementation from{" "}
          <span className="headline-serif italic font-normal">weeks to hours</span>.
          The privacy model is exactly what our users demanded.
        </blockquote>
        <div>
          <p className="font-semibold text-neutral-900">Sarah Kim</p>
          <p className="text-sm text-neutral-500">
            VP of Product at StreamVault
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/* ── CTASection (inline) ── */
function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24">
      <div className="absolute inset-0 grid-background opacity-30 pointer-events-none" />
      <motion.div
        ref={ref}
        className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
          Ready to take control of{" "}
          <span className="headline-serif italic font-normal">your age data</span>?
        </h2>
        <p className="text-lg text-neutral-500 leading-relaxed mb-10 max-w-xl mx-auto">
          Join thousands of users and platforms that trust Chrono for
          privacy-first, hassle-free age verification.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base text-white bg-neutral-900 hover:bg-neutral-800 transition-colors"
            >
              Start verifying for free
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <a
              href="#features"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-medium text-base text-neutral-700 border border-neutral-300 hover:border-neutral-400 hover:bg-neutral-50 transition-all"
            >
              Explore features
            </a>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 text-neutral-400">
          <div className="flex items-center gap-2 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            SOC 2 Compliant
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            Sub-2s verification
          </div>
          <div className="flex items-center gap-2 text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            99.9% uptime
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ── Landing Page ── */
export default function Landing() {
  const tryRef = useRef<HTMLElement>(null);
  const handleStartClick = () =>
    tryRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="landing-page relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero onStartClick={handleStartClick} />
        <Features />
        <TestimonialSection />
        <TrySection ref={tryRef} />
        <NarrativeSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
