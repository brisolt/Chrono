"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

interface HeroProps {
  onStartClick?: () => void;
}

/* ── ProductPreview ── */
function ProductPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-4xl mx-auto rounded-2xl border border-neutral-200 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.08)] overflow-hidden"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Browser Chrome */}
      <div className="h-12 bg-neutral-50 border-b border-neutral-200 flex items-center px-4 gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-neutral-300" />
          <div className="w-3 h-3 rounded-full bg-neutral-300" />
          <div className="w-3 h-3 rounded-full bg-neutral-300" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-neutral-100 text-xs text-neutral-400">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            app.chrono.id/dashboard
          </div>
        </div>
      </div>

      {/* App Layout */}
      <div className="flex min-h-[340px]">
        {/* Sidebar */}
        <div className="hidden md:flex w-52 flex-col border-r border-neutral-100 bg-neutral-50/50 p-4">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-7 h-7 flex items-center justify-center">
              <Image
                src="/logo.png"
                alt="Chrono"
                width={28}
                height={28}
              />
            </div>
            <span className="text-sm font-bold text-neutral-900">Chrono</span>
          </div>
          <nav className="space-y-1">
            {[
              { label: "Overview", active: true },
              { label: "Connected Apps", active: false },
              { label: "Activity", active: false },
              { label: "Settings", active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  item.active
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-500 hover:text-neutral-700"
                }`}
              >
                {item.label}
              </div>
            ))}
          </nav>
          <div className="mt-auto pt-4 flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600">
              WC
            </div>
            <div>
              <p className="text-[10px] font-medium text-neutral-700">William C.</p>
              <p className="text-[9px] text-neutral-400">Verified</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">Good morning, William</h3>
              <p className="text-xs text-neutral-400">Your verification is active</p>
            </div>
            <div className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-700 flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Verified: 18-21
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Connected Apps", value: "4" },
              { label: "Revoked", value: "1" },
              { label: "Last Linked", value: "2d ago" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-neutral-50 border border-neutral-100 p-3 text-center">
                <p className="text-lg font-bold text-neutral-900">{stat.value}</p>
                <p className="text-[10px] text-neutral-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Age Band Bar */}
          <div className="flex gap-1 rounded-lg bg-neutral-50 p-1">
            {[
              { label: "<13", active: false },
              { label: "13-17", active: false },
              { label: "18-21", active: true },
              { label: "21-35", active: false },
              { label: "40+", active: false },
            ].map((band) => (
              <div
                key={band.label}
                className={`flex-1 rounded-md py-2 text-center text-[10px] font-medium transition-colors ${
                  band.active
                    ? "bg-indigo-500 text-white"
                    : "text-neutral-400"
                }`}
              >
                {band.label}
              </div>
            ))}
          </div>

          {/* Connected Apps Row */}
          <div className="space-y-2">
            <p className="text-[10px] font-medium text-neutral-400 uppercase tracking-wider">Connected Apps</p>
            <div className="flex gap-2">
              {[
                { name: "Twitch", color: "bg-purple-600", letter: "T" },
                { name: "GameHub", color: "bg-green-600", letter: "G" },
                { name: "ArcadeX", color: "bg-orange-500", letter: "A" },
                { name: "StreamVault", color: "bg-blue-600", letter: "S" },
              ].map((app) => (
                <div key={app.name} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-neutral-50 border border-neutral-100">
                  <div className={`w-5 h-5 rounded-md ${app.color} flex items-center justify-center text-[9px] font-bold text-white`}>
                    {app.letter}
                  </div>
                  <span className="text-[10px] text-neutral-600">{app.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── LogoCloud ── */
function LogoCloud() {
  const brands = ["ArcadeX", "StreamVault", "PixelForge", "CodeArena", "GameHub", "NeonPlay"];

  return (
    <motion.div
      className="mt-16 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.8 }}
    >
      <p className="text-xs font-medium text-neutral-400 uppercase tracking-widest mb-8">
        Trusted by innovative platforms
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {brands.map((brand) => (
          <span key={brand} className="text-base font-medium text-neutral-400">
            {brand}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Hero ── */
const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20">
      {/* Dot Grid Background */}
      <div className="absolute inset-0 grid-background opacity-40 pointer-events-none" />

      <motion.div className="relative z-10 w-full max-w-6xl mx-auto px-6" style={{ opacity }}>
        {/* Badge */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="landing-badge">
            <span className="badge-dot" />
            Privacy-first age verification
          </div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Verify once, share{" "}
          <br className="hidden md:block" />
          <span className="headline-serif italic font-normal">only what&apos;s needed</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-xl mx-auto text-center mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Chrono lets you prove your age once and connect it to{" "}
          <span className="text-neutral-900 font-medium">every app you use</span>.
          No more sharing your birthday everywhere — just a simple, private age band.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base text-white bg-neutral-900 hover:bg-neutral-800 transition-colors"
            >
              Get started free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
          <motion.button
            onClick={onStartClick}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-medium text-base text-neutral-700 border border-neutral-300 hover:border-neutral-400 hover:bg-neutral-50 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            See how it works
          </motion.button>
        </motion.div>

        {/* Product Preview */}
        <div className="mt-16">
          <ProductPreview />
        </div>

        {/* Logo Cloud */}
        <LogoCloud />
      </motion.div>
    </section>
  );
};

export default Hero;
