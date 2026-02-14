"use client";

import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Logo from "./Logo";
import { useAuth } from "@/lib/context/auth-context";

const navLinks = ["Features", "How It Works", "About"];

const Navbar: React.FC = () => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { isAuthenticated } = useAuth();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) setHidden(true);
    else setHidden(false);
    setScrolled(latest > 50);
  });

  return (
    <>
      {/* Announcement Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] bg-neutral-900 text-white text-center py-2.5 px-4"
        initial={{ y: -40 }}
        animate={{ y: hidden ? -40 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-xs font-medium">
          Chrono is now in public beta —{" "}
          <Link href="/dashboard" className="underline underline-offset-2 inline-flex items-center gap-1 hover:text-indigo-300 transition-colors">
            Try the dashboard
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </p>
      </motion.div>

      {/* Main Nav */}
      <motion.nav
        className={`fixed left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-b border-neutral-200"
            : "bg-transparent"
        }`}
        style={{ top: 40 }}
        initial={{ y: -100 }}
        animate={{ y: hidden ? -140 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2.5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={28} />
              <span className="text-lg font-bold tracking-tight text-neutral-900">
                Chrono
              </span>
            </Link>
          </motion.div>

          {/* Desktop Links */}
          <motion.div
            className="hidden md:flex items-center gap-8"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
              >
                {link}
              </a>
            ))}
          </motion.div>

          {/* Auth Buttons */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden sm:inline-flex text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-neutral-900 text-white hover:bg-neutral-800 transition-colors"
                >
                  Start for free
                </Link>
              </>
            )}
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
};

export default Navbar;
