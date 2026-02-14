"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Marquee } from "@/components/magicui/marquee";
import { AnimatedGridPattern } from "@/components/magicui/animated-grid";
import {
  Shield,
  Link2,
  Eye,
  Timer,
  ArrowRight,
  CheckCircle,
  Lock,
  Fingerprint,
  Code2,
  Zap,
  Globe,
  Users,
  Moon,
  Sun,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem("chrono-theme");
    if (stored === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);
  const toggle = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("chrono-theme", next ? "dark" : "light");
      return next;
    });
  };
  return (
    <Button variant="ghost" size="icon" onClick={toggle} className="h-8 w-8">
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const fakeBrands = [
  { name: "ArcadeX", icon: "A" },
  { name: "StreamVault", icon: "S" },
  { name: "PixelForge", icon: "P" },
  { name: "CodeArena", icon: "C" },
  { name: "GameHub", icon: "G" },
  { name: "NeonPlay", icon: "N" },
  { name: "VaultNet", icon: "V" },
  { name: "ByteShift", icon: "B" },
];

function HeroDashboardPreview() {
  return (
    <div className="relative w-full max-w-sm">
      <div className="rounded-xl border bg-card/80 backdrop-blur-sm shadow-2xl shadow-primary/10 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-muted-foreground">
            Verification Active
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Your Age Band</p>
          <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-sm font-semibold px-3 py-1">
            <CheckCircle className="mr-1.5 h-3.5 w-3.5" />
            Verified: 18&ndash;21
          </Badge>
        </div>
        <div className="space-y-1.5">
          <p className="text-xs text-muted-foreground">Connected Apps</p>
          <div className="flex gap-1.5">
            {["bg-purple-600", "bg-green-600", "bg-orange-600"].map(
              (color, i) => (
                <div
                  key={i}
                  className={`h-7 w-7 rounded-md ${color} flex items-center justify-center text-white text-[10px] font-bold`}
                >
                  {["T", "G", "A"][i]}
                </div>
              )
            )}
            <div className="h-7 w-7 rounded-md bg-muted flex items-center justify-center text-muted-foreground text-[10px]">
              +3
            </div>
          </div>
        </div>
        <div className="flex gap-1 rounded-md bg-muted/50 p-1">
          {[
            { label: "<13", active: false },
            { label: "13-17", active: false },
            { label: "18-21", active: true },
            { label: "21-35", active: false },
            { label: "40+", active: false },
          ].map((band) => (
            <div
              key={band.label}
              className={`flex-1 rounded py-1 text-center text-[9px] font-medium ${
                band.active
                  ? "bg-emerald-500 text-white"
                  : "text-muted-foreground"
              }`}
            >
              {band.label}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-xl bg-primary/5 blur-xl" />
      <div className="absolute -left-6 -bottom-6 h-24 w-24 rounded-full bg-violet-500/5 blur-xl" />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <Timer className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold tracking-tight">Chrono</span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild>
            <a href="#how-it-works">How It Works</a>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <a href="#developers">Developers</a>
          </Button>
          <Button size="sm" asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden pt-14">
      <AnimatedGridPattern
        className="absolute inset-0 opacity-30 dark:opacity-15 [mask-image:radial-gradient(500px_circle_at_center,white,transparent)]"
        numSquares={30}
        maxOpacity={0.3}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-24 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex-1 space-y-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
          >
            <Badge variant="secondary" className="mb-4 gap-1.5 px-3 py-1">
              <Zap className="h-3 w-3" />
              Age Verification, Simplified
            </Badge>
          </motion.div>
          <motion.h1
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
          >
            Prove your age once.{" "}
            <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
              Share only what&apos;s needed.
            </span>
          </motion.h1>
          <motion.p
            className="max-w-lg text-lg text-muted-foreground"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
          >
            Chrono lets you verify your age once and connect it to all your
            favorite apps. No more sharing your birthday everywhere &mdash; just
            a simple, privacy-first age band.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
          >
            <Button size="lg" className="gap-2" asChild>
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#dashboard-preview">View Demo Dashboard</a>
            </Button>
          </motion.div>
          <motion.div
            className="flex items-center gap-6 pt-4 text-sm text-muted-foreground"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={4}
          >
            <span className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              Privacy-first
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              One-time verify
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              Full control
            </span>
          </motion.div>
        </div>
        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
        >
          <HeroDashboardPreview />
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      icon: Fingerprint,
      title: "Verify Once",
      description:
        "Complete a one-time age verification. Your data is processed and distilled into a simple age band \u2014 no raw personal data is stored long-term.",
    },
    {
      icon: Link2,
      title: "Connect Apps",
      description:
        "Link your favorite apps and services. Each connection only sees your age band, not your actual date of birth or identity documents.",
    },
    {
      icon: Eye,
      title: "Control Access",
      description:
        "Manage exactly what each app can see. Revoke access anytime, toggle visibility of your last-verified date, and stay in full control.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
        >
          <Badge variant="secondary" className="mb-3">
            How It Works
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Three simple steps
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            Get verified and connected in minutes.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i + 1}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/20 transition-colors">
                <CardContent className="p-6 space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono text-primary/60">
                      0{i + 1}
                    </span>
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PrivacySection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <Badge variant="secondary">Privacy &amp; Security</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your data stays yours
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Chrono never stores raw personal data long-term. After
              verification, only a minimal, abstracted result &mdash; your age
              band &mdash; is kept. Identity documents are processed and
              discarded.
            </p>
            <ul className="space-y-3">
              {[
                "No raw DOB stored after verification",
                "Only age bands are shared with apps",
                "Revoke any app\u2019s access instantly",
                "End-to-end encrypted verification flow",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <Card className="relative overflow-hidden border-primary/10 bg-gradient-to-br from-primary/5 via-card to-violet-500/5">
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="rounded-full bg-primary/10 p-3">
                      <Lock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Data Flow</p>
                      <p className="text-xs text-muted-foreground">
                        How your data is handled
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      { step: "Document Upload", status: "Encrypted" },
                      { step: "Identity Check", status: "Processed" },
                      { step: "Age Extraction", status: "Abstracted" },
                      { step: "Band Assignment", status: "Stored" },
                      { step: "Raw Data", status: "Discarded" },
                    ].map((item, i) => (
                      <div
                        key={item.step}
                        className="flex items-center justify-between rounded-lg bg-background/50 px-4 py-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-[10px] font-mono text-primary">
                            {i + 1}
                          </span>
                          <span className="text-sm">{item.step}</span>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            item.status === "Discarded"
                              ? "border-red-500/30 text-red-500 text-[10px]"
                              : item.status === "Stored"
                                ? "border-emerald-500/30 text-emerald-500 text-[10px]"
                                : "text-[10px]"
                          }
                        >
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DeveloperSection() {
  return (
    <section id="developers" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
          >
            <Card className="overflow-hidden border-border/50 bg-[#0d1117] text-[#c9d1d9]">
              <div className="flex items-center gap-2 border-b border-[#30363d] px-4 py-2.5">
                <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
                <span className="ml-2 text-xs text-[#8b949e] font-mono">
                  integration.tsx
                </span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed">
                <p>
                  <span className="text-[#ff7b72]">import</span>{" "}
                  <span className="text-[#c9d1d9]">{"{"}</span>{" "}
                  <span className="text-[#d2a8ff]">ChronoConnect</span>{" "}
                  <span className="text-[#c9d1d9]">{"}"}</span>{" "}
                  <span className="text-[#ff7b72]">from</span>{" "}
                  <span className="text-[#a5d6ff]">
                    &apos;@chrono/sdk&apos;
                  </span>
                </p>
                <br />
                <p>
                  <span className="text-[#ff7b72]">const</span>{" "}
                  <span className="text-[#d2a8ff]">chrono</span>{" "}
                  <span className="text-[#ff7b72]">=</span>{" "}
                  <span className="text-[#79c0ff]">new</span>{" "}
                  <span className="text-[#d2a8ff]">ChronoConnect</span>
                  <span className="text-[#c9d1d9]">({"{"}</span>
                </p>
                <p className="pl-4">
                  <span className="text-[#c9d1d9]">appId:</span>{" "}
                  <span className="text-[#a5d6ff]">
                    &apos;your-app-id&apos;
                  </span>
                  <span className="text-[#c9d1d9]">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-[#c9d1d9]">scopes:</span>{" "}
                  <span className="text-[#c9d1d9]">[</span>
                  <span className="text-[#a5d6ff]">
                    &apos;age_band&apos;
                  </span>
                  <span className="text-[#c9d1d9]">]</span>
                </p>
                <p>
                  <span className="text-[#c9d1d9]">{"}"})</span>
                </p>
                <br />
                <p>
                  <span className="text-[#8b949e]">
                    {"// "}Get user&apos;s age band
                  </span>
                </p>
                <p>
                  <span className="text-[#ff7b72]">const</span>{" "}
                  <span className="text-[#c9d1d9]">band</span>{" "}
                  <span className="text-[#ff7b72]">=</span>{" "}
                  <span className="text-[#ff7b72]">await</span>{" "}
                  <span className="text-[#d2a8ff]">chrono</span>
                  <span className="text-[#c9d1d9]">.</span>
                  <span className="text-[#d2a8ff]">getAgeBand</span>
                  <span className="text-[#c9d1d9]">()</span>
                </p>
                <p>
                  <span className="text-[#8b949e]">
                    {"// => { band: '18_21', verified: true }"}
                  </span>
                </p>
              </div>
            </Card>
          </motion.div>
          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
          >
            <Badge variant="secondary">For Developers</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Add Chrono in minutes
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Integrate age verification like &ldquo;Sign in with
              Google&rdquo;. Drop in our SDK, configure your scopes, and let
              Chrono handle the rest. No compliance headaches, no complex flows.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Code2, label: "Simple SDK" },
                { icon: Shield, label: "Compliant" },
                { icon: Zap, label: "Fast Integration" },
                { icon: Globe, label: "Multi-platform" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm"
                >
                  <item.icon className="h-4 w-4 text-primary" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <Button className="gap-2" asChild>
              <Link href="/dashboard">
                Try the Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DashboardPreviewSection() {
  return (
    <section id="dashboard-preview" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
        >
          <Badge variant="secondary" className="mb-3">
            Dashboard Preview
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Your verification hub
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            A clean, intuitive dashboard to manage all your age verification
            connections.
          </p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1}
        >
          <Card className="overflow-hidden border-border/50">
            <CardContent className="p-0">
              <div className="flex">
                <div className="hidden sm:flex w-48 flex-col border-r bg-muted/30 p-4">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center">
                      <Timer className="h-3.5 w-3.5 text-primary-foreground" />
                    </div>
                    <span className="text-sm font-bold">Chrono</span>
                  </div>
                  {["Overview", "Connected Apps", "Activity", "Settings"].map(
                    (item, i) => (
                      <div
                        key={item}
                        className={`rounded-md px-3 py-2 text-xs ${
                          i === 0
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground"
                        }`}
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Good morning, William</h3>
                      <p className="text-xs text-muted-foreground">
                        Your verification is active
                      </p>
                    </div>
                    <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                      <CheckCircle className="mr-1 h-3 w-3" /> 18&ndash;21
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Connected", value: "4" },
                      { label: "Revoked", value: "1" },
                      { label: "Last Link", value: "2d ago" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg bg-muted/50 p-3 text-center"
                      >
                        <p className="text-lg font-bold">{stat.value}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-1 rounded-md bg-muted/50 p-1">
                    {[
                      { label: "<13", active: false },
                      { label: "13-17", active: false },
                      { label: "18-21", active: true },
                      { label: "21-35", active: false },
                      { label: "40+", active: false },
                    ].map((b) => (
                      <div
                        key={b.label}
                        className={`flex-1 rounded py-1.5 text-center text-[10px] font-medium ${
                          b.active
                            ? "bg-emerald-500 text-white"
                            : "text-muted-foreground"
                        }`}
                      >
                        {b.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        <div className="text-center mt-8">
          <Button size="lg" className="gap-2" asChild>
            <Link href="/dashboard">
              Open Full Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function LogoStripSection() {
  return (
    <section className="py-16 border-y bg-muted/20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by innovative apps and platforms
        </p>
        <Marquee pauseOnHover duration="30s">
          {fakeBrands.map((brand) => (
            <div
              key={brand.name}
              className="mx-6 flex items-center gap-2 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-muted text-sm font-bold">
                {brand.icon}
              </div>
              <span className="text-sm font-medium whitespace-nowrap">
                {brand.name}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah K.",
      role: "Product Lead at StreamVault",
      quote:
        "Chrono cut our age verification implementation time from weeks to hours. The SDK is incredibly simple.",
    },
    {
      name: "Marcus T.",
      role: "CTO at ArcadeX",
      quote:
        "Finally, a privacy-first approach to age verification that our users actually trust.",
    },
    {
      name: "Priya R.",
      role: "Engineering at CodeArena",
      quote:
        "The minimal data exposure model is exactly what we needed for COPPA compliance.",
    },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          className="text-center mb-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
        >
          <Badge variant="secondary" className="mb-3">
            What People Say
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by developers
          </h2>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i + 1}
            >
              <Card className="h-full">
                <CardContent className="p-6 space-y-4">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <svg
                        key={j}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to simplify age verification?
          </h2>
          <p className="text-muted-foreground">
            Join thousands of apps that trust Chrono for privacy-first,
            hassle-free age verification.
          </p>
          <div className="flex justify-center gap-3">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/dashboard">
                Get Started Free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#developers">Read the Docs</a>
            </Button>
          </div>
          <div className="flex items-center justify-center gap-6 pt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" /> 50K+ users
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-4 w-4" /> SOC 2 compliant
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    { label: "Product", href: "#" },
    { label: "Docs", href: "#developers" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ];

  return (
    <footer className="border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
            <Timer className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold">Chrono</span>
          <span className="text-xs text-muted-foreground ml-2">
            &copy; 2026
          </span>
        </div>
        <div className="flex gap-6">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <LogoStripSection />
      <HowItWorksSection />
      <PrivacySection />
      <DeveloperSection />
      <DashboardPreviewSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
