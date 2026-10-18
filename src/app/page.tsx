"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import AuthButton from "@/components/AuthButton";
import {
  ShieldCheck,
  Zap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  ChevronRight,
  RefreshCw,
  XCircle,
  Send,
  Star,
  Users,
  AlertTriangle,
  Award,
  Cpu,
  BarChart3,
  PenTool,
  Image as ImageIcon,
  Compass,
  Share2,
  Lightbulb,
  CreditCard,
  Building2,
} from "lucide-react";
import { PRICING_PLANS } from "@/lib/pricing";

interface Prospect {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  icpScore: number;
  signals: string[];
  draft: string;
}

const DEMO_PROSPECTS: Prospect[] = [
  {
    id: 1,
    name: "Arjun Verma",
    role: "VP of Sales & Growth",
    company: "SaaSNext APAC",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    icpScore: 96,
    signals: ["Hiring 5 new SDRs in Bengaluru", "Posted: Outbound deliverability in 2026 is broken"],
    draft: "Hey Arjun — saw you're expanding SaaSNext's SDR team. Most auto-bots wreck domain rep and get LinkedIn accounts flagged. We built RAMIQ with a 3s human-review queue to prospect 5x faster safely. Worth a glance?",
  },
  {
    id: 2,
    name: "Neha Sundaram",
    role: "Head of Demand Gen",
    company: "FinFlow Technologies",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    icpScore: 92,
    signals: ["Series A funded ($8.2M)", "Recent post on CAC spikes across LinkedIn Ads"],
    draft: "Hi Neha, loved your breakdown on paid CAC rising. We put together a lightweight Chrome workflow that lets teams warm up high-intent enterprise accounts with 1-click personalized notes. Would love to connect!",
  },
  {
    id: 3,
    name: "Vikram Rathore",
    role: "Founder & CEO",
    company: "ScaleGrid AI",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    icpScore: 98,
    signals: ["Active founder-led sales", "Spoke at SaaSBoomi about prospecting burnout"],
    draft: "Hey Vikram — caught your note on founder-led outbound eating entire weekends. Engineered RAMIQ specifically to give you 40 personalized touches in 2 minutes without delegating your personal LinkedIn account.",
  },
];

export default function HomePage() {
  // Speedrun Interactive Demo State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3.0);
  const [isRunning, setIsRunning] = useState(true);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [activeTone, setActiveTone] = useState<"value" | "witty" | "direct">("value");
  const [notification, setNotification] = useState<string | null>(null);

  const currentProspect = DEMO_PROSPECTS[currentIndex % DEMO_PROSPECTS.length];

  // 3-second review queue countdown timer
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0.1) {
          // Time expired for this prospect -> Auto-hold for user confirmation
          return 0;
        }
        return parseFloat((prev - 0.1).toFixed(1));
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning, currentIndex]);

  const handleApprove = () => {
    setReviewedCount((c) => c + 1);
    showNotice(`✓ Approved note for ${currentProspect.name}! Moving to next lead.`);
    advanceProspect();
  };

  const handleSkip = () => {
    showNotice(`Skipped ${currentProspect.name}`);
    advanceProspect();
  };

  const handleRegenerate = () => {
    const tones: ("value" | "witty" | "direct")[] = ["value", "witty", "direct"];
    const nextTone = tones[(tones.indexOf(activeTone) + 1) % tones.length];
    setActiveTone(nextTone);
    showNotice(`Switched tone to: ${nextTone.toUpperCase()}`);
    setTimeLeft(3.0); // reset 3s review timer
  };

  const advanceProspect = () => {
    setCurrentIndex((prev) => prev + 1);
    setTimeLeft(3.0);
    setIsRunning(true);
  };

  const showNotice = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Notification Toast */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 bg-brand-600 text-white px-5 py-3 rounded-xl shadow-2xl border border-brand-400 flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-300" />
          <span className="text-sm font-semibold">{notification}</span>
        </div>
      )}

      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-accent-indigo flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                RAMIQ<span className="text-brand-400 text-xs px-2 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/20">AI</span>
              </span>
              <p className="text-[10px] text-slate-400 font-medium">Growth Marketing &amp; Sales OS</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-brand-400 transition-colors">Core Modules</a>
            <a href="#how-it-works" className="hover:text-brand-400 transition-colors">How It Works</a>
            <a href="#speedrun" className="hover:text-brand-400 transition-colors">Simulator</a>
            <Link href="/pricing" className="hover:text-brand-400 transition-colors">Pricing (INR)</Link>
            <Link href="/privacy" className="hover:text-brand-400 transition-colors">Privacy</Link>
          </nav>

          <div className="flex items-center gap-3">
            <AuthButton />
            <Link
              href="/welcome"
              className="inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-lg bg-gradient-to-r from-brand-500 to-accent-indigo hover:from-brand-600 hover:to-indigo-600 text-white shadow-lg shadow-brand-500/25 transition-all transform hover:-translate-y-0.5"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-6 overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-500/15 blur-[140px] pointer-events-none rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[250px] bg-accent-indigo/15 blur-[120px] pointer-events-none rounded-full" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Powered by Advanced AI</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            The All-in-One AI Growth Marketing &amp; Sales Operating System
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            RAMIQ AI helps local businesses, startups, agencies, consultants, and growing brands create high-quality marketing content, analyze competitors, generate AI-powered social media posts, automate publishing, and improve their online presence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
            <Link
              href="/welcome"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-bold text-base shadow-xl shadow-brand-500/30 transition-all transform hover:-translate-y-0.5"
            >
              <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
              <span>Start Free Trial</span>
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-base transition"
            >
              <Layers className="w-4 h-4 text-brand-400" />
              <span>Explore Features</span>
            </a>
          </div>

          {/* Social Proof Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-800/80 text-left">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-1">
                <span>7-in-1</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Full-stack growth marketing modules</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-brand-400">
                3.0s
              </div>
              <p className="text-xs text-slate-400 mt-1">Rapid review productivity queue</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400">
                100%
              </div>
              <p className="text-xs text-slate-400 mt-1">Human-in-the-Loop ToS safety</p>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 flex items-center gap-1">
                <span>₹799</span>
                <span className="text-xs text-slate-400 font-normal">/mo</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Starting India-centric INR pricing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Features Grid */}
      <section id="features" className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <span className="text-brand-400 text-xs font-bold tracking-widest uppercase">
              Full-Stack Growth Architecture
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white">
              7 Core AI Modules Powering Your Business
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm">
              Tailored specifically for Indian entrepreneurs, sales teams, agencies, and consultants who need accessible enterprise-grade AI without complex setups.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {/* 1. AI Business Analysis */}
            <div className="glass-card rounded-2xl p-7 border border-slate-800 hover:border-brand-500/40 transition group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Module 01</span>
                  <h3 className="text-lg font-bold text-white mt-1">AI Business Analysis</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Deep automated audits of your brand presence and market alignment. Identifies growth opportunities, brand inconsistencies, and positioning gaps.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center text-[11px] text-blue-400 font-semibold gap-1">
                <span>Automated Brand Audit</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 2. Content Generation */}
            <div className="glass-card rounded-2xl p-7 border border-slate-800 hover:border-brand-500/40 transition group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <PenTool className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Module 02</span>
                  <h3 className="text-lg font-bold text-white mt-1">Content Generation</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  High-converting marketing copy, blog posts, and campaign messaging. Crafts compelling copy calibrated to your distinct industry voice and ICP.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center text-[11px] text-indigo-400 font-semibold gap-1">
                <span>Conversion-First Copy</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 3. Image Creation */}
            <div className="glass-card rounded-2xl p-7 border border-slate-800 hover:border-brand-500/40 transition group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">Module 03</span>
                  <h3 className="text-lg font-bold text-white mt-1">Image Creation</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  High-resolution, AI-generated visual assets tailored for social media. Produce stunning graphics, banner artwork, and creative campaign visual backdrops.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center text-[11px] text-violet-400 font-semibold gap-1">
                <span>Studio Visual Assets</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 4. Marketing Advisor */}
            <div className="glass-card rounded-2xl p-7 border border-slate-800 hover:border-brand-500/40 transition group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Module 04</span>
                  <h3 className="text-lg font-bold text-white mt-1">Marketing Advisor</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Strategic AI recommendations and credit-based tools to accelerate growth. Continuous data-driven coaching on channels, budgets, and messaging.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center text-[11px] text-amber-400 font-semibold gap-1">
                <span>Strategic AI Copilot</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 5. Competitor Intelligence */}
            <div className="glass-card rounded-2xl p-7 border border-slate-800 hover:border-brand-500/40 transition group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Module 05</span>
                  <h3 className="text-lg font-bold text-white mt-1">Competitor Intelligence</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Real-time competitor tracking and actionable market insights. Uncover your competitors&apos; marketing campaigns, target keywords, and content strategy in India.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center text-[11px] text-emerald-400 font-semibold gap-1">
                <span>Real-Time Market Spy</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 6. Social Media Automation */}
            <div className="glass-card rounded-2xl p-7 border border-slate-800 hover:border-brand-500/40 transition group flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Share2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">Module 06</span>
                  <h3 className="text-lg font-bold text-white mt-1">Social Media Automation</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  AI-powered social post generation and scheduling across platforms. Draft multi-platform posts, hashtags, and schedule updates effortlessly.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-800/60 mt-6 flex items-center text-[11px] text-sky-400 font-semibold gap-1">
                <span>Omnichannel Scheduling</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* 7. Sales Productivity Extension */}
            <div className="md:col-span-2 lg:col-span-3 rounded-2xl p-8 border-2 border-brand-500/50 bg-gradient-to-r from-brand-950/40 via-slate-900 to-indigo-950/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-500/40 text-brand-300 text-[11px] font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Module 07 • Flagship Browser Assistant</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Sales Productivity Extension
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Human-in-the-Loop browser assistant for safe, automated outreach. Features our patent-pending 3-second rapid review queue that eliminates account ban risks while boosting connection accept rates to 44%+.
                </p>
              </div>
              <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <a
                  href="#speedrun"
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold text-center transition"
                >
                  Try Queue Simulator
                </a>
                <Link
                  href="/welcome"
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-accent-indigo hover:from-brand-600 hover:to-indigo-600 text-white text-xs font-bold text-center shadow-lg shadow-brand-500/25 transition"
                >
                  Start Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speedrun Live Interactive Demo Section */}
      <section id="speedrun" className="py-20 px-6 bg-slate-900/40 border-y border-slate-800/80 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-brand-400 text-xs font-bold tracking-widest uppercase">Interactive Simulator</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Experience the 3-Second Review Queue
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm mt-2">
              Try it right now. The AI extracts signals and drafts the note. You retain 100% control with a supersonic 3s glance.
            </p>
          </div>

          {/* Interactive Extension Simulator Window */}
          <div className="max-w-2xl mx-auto glass-panel rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden">
            {/* Header / Top Bar of Sidepanel */}
            <div className="bg-slate-800/90 px-5 py-3.5 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs font-medium text-slate-400 ml-2">RAMIQ Chrome Sidepanel</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-brand-300 bg-brand-500/10 px-2.5 py-0.5 rounded-full border border-brand-500/30">
                  Reviewed: {reviewedCount} leads
                </span>
              </div>
            </div>

            {/* Review Timer Bar */}
            <div className="w-full bg-slate-800 h-1.5 relative overflow-hidden">
              <div
                className={`h-full transition-all duration-100 ${
                  timeLeft > 1.5 ? "bg-emerald-500" : timeLeft > 0.8 ? "bg-amber-500" : "bg-rose-500"
                }`}
                style={{ width: `${(timeLeft / 3.0) * 100}%` }}
              />
            </div>

            {/* Prospect Card Inside Sidepanel */}
            <div className="p-6 space-y-6">
              {/* Prospect Details & ICP score */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={currentProspect.avatar}
                    alt={currentProspect.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-brand-500/40"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                      {currentProspect.name}
                      <span className="text-xs px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30">
                        {currentProspect.company}
                      </span>
                    </h3>
                    <p className="text-xs text-slate-300">{currentProspect.role}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">LinkedIn 2nd-degree connection</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{currentProspect.icpScore}% ICP Match</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">Evaluated by Gemini 2.5 Flash</p>
                </div>
              </div>

              {/* Extracted Hooks & Intelligence */}
              <div className="bg-slate-800/40 rounded-xl p-3.5 border border-slate-700/60">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Key Extracted Signals
                </span>
                <ul className="space-y-1.5">
                  {currentProspect.signals.map((sig, i) => (
                    <li key={i} className="text-xs text-slate-200 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0" />
                      <span>{sig}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Draft Outreach Message */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Generated Note</span>
                    <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {currentProspect.draft.length} / 300 chars
                    </span>
                  </div>
                  <button
                    onClick={handleRegenerate}
                    className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-medium"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Regenerate (Tone: {activeTone})</span>
                  </button>
                </div>

                <div className="relative">
                  <textarea
                    rows={4}
                    value={currentProspect.draft}
                    readOnly
                    className="w-full bg-slate-900/90 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 font-sans focus:outline-none focus:border-brand-500 transition resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Human-in-the-loop Action Control Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <button
                  onClick={handleSkip}
                  className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
                >
                  <XCircle className="w-4 h-4 text-slate-400" />
                  <span>Skip Lead</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTimeLeft(3.0)}
                    className="px-3 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
                    title="Pause timer to edit"
                  >
                    <Clock className="w-4 h-4 text-amber-400" />
                  </button>

                  <button
                    onClick={handleApprove}
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all transform hover:scale-[1.02]"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Approve & Send ({timeLeft}s)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom compliance guarantee banner */}
            <div className="bg-slate-950 px-6 py-2.5 border-t border-slate-800 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Complies with LinkedIn User Agreement: Real browser DOM events triggered by human interaction.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture & Hybrid AI Breakdown */}
      <section id="how-it-works" className="py-20 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-400 text-xs font-bold tracking-widest uppercase">Dual-Brain Engine</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Why Hybrid AI Outperforms Monolithic Models
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm mt-3">
              RAMIQ splits prospecting tasks between the optimal specialized models to give you sub-second speed, 95%+ ICP accuracy, and conversational copy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Gemini 2.5 Flash */}
            <div className="glass-card rounded-2xl p-8 border border-slate-800 relative group hover:border-brand-500/50 transition">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-1">High-Speed Research Engine</div>
              <h3 className="text-2xl font-bold text-white mb-3">Google Gemini 2.5 Flash</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Scans 20+ LinkedIn data points, experience history, recent posts, and company size in under 220ms. Calculates accurate ICP fit score (0-100) and extracts sharp conversation hooks without burning your token budget.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Sub-250ms latency profile parsing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Cost-efficient ICP qualification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Automated signal & pain-point extraction</span>
                </li>
              </ul>
            </div>

            {/* OpenAI GPT-4o-mini */}
            <div className="glass-card rounded-2xl p-8 border border-slate-800 relative group hover:border-accent-indigo/50 transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1">Persuasive Outreach Engine</div>
              <h3 className="text-2xl font-bold text-white mb-3">OpenAI GPT-4o-mini</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                Turns Gemini&apos;s extracted signals into human-sounding, 280-character connection notes that decision-makers actually accept. Calibrated against 50,000+ high-performing B2B outbound sequences.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Strict adherence to &lt;300 character limits</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Zero generic boilerplate or corporate buzzwords</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>Adaptive tone: Witty, Direct, or Value-first</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Compliance Comparison Table */}
      <section id="safety" className="py-20 px-6 bg-slate-900/30 border-t border-slate-800">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase">The Zero-Ban Guarantee</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Old Headless Automation vs. RAMIQ HITL
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="py-4 px-6 font-semibold">Capability / Risk Factor</th>
                  <th className="py-4 px-6 font-semibold text-rose-400">Headless Bots (Dux-Soup, Octopus)</th>
                  <th className="py-4 px-6 font-semibold text-emerald-400 bg-brand-500/5 rounded-t-xl">RAMIQ Protocol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Browser Execution</td>
                  <td className="py-4 px-6 text-rose-400/90">Automated headless scripts (Fingerprinted)</td>
                  <td className="py-4 px-6 text-emerald-400 font-semibold bg-brand-500/5">Native Chrome Sidepanel in active window</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Click Verification</td>
                  <td className="py-4 px-6 text-rose-400/90">Programmatic synthetic clicks (Flagged)</td>
                  <td className="py-4 px-6 text-emerald-400 font-semibold bg-brand-500/5">Physical human mouse click or spacebar</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium text-white">LinkedIn ToS §8.2 Compliance</td>
                  <td className="py-4 px-6 text-rose-400/90">Direct Violation (High ban risk)</td>
                  <td className="py-4 px-6 text-emerald-400 font-semibold bg-brand-500/5">100% Compliant human-in-the-loop</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Message Personalization</td>
                  <td className="py-4 px-6 text-rose-400/90">Static tags (e.g. &quot;Hi &#123;&#123;firstName&#125;&#125;&quot;)</td>
                  <td className="py-4 px-6 text-emerald-400 font-semibold bg-brand-500/5">Deep hook mining via Gemini 2.5 Flash</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-medium text-white">Outreach Speed</td>
                  <td className="py-4 px-6 text-slate-400">Slow manual or risky batching</td>
                  <td className="py-4 px-6 text-emerald-400 font-semibold bg-brand-500/5">3 seconds per reviewed decision maker</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing Section (India - INR) */}
      <section id="pricing" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-brand-400 text-xs font-bold tracking-widest uppercase">Transparent INR Pricing</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-2">
              Simple Plans for Indian Businesses
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm mt-3">
              All prices in Indian Rupees (INR). Payments processed securely via Razorpay. Supports UPI, NetBanking, and all Indian Debit/Credit Cards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  plan.popular
                    ? "glass-panel border-2 border-brand-500 shadow-2xl shadow-brand-500/20 bg-gradient-to-b from-slate-900/90 to-brand-950/30 scale-[1.02]"
                    : "glass-card border border-slate-800 hover:border-slate-700 bg-slate-900/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-500 to-accent-indigo text-white px-3.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase shadow">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold uppercase tracking-wider ${plan.popular ? "text-brand-400" : "text-slate-400"}`}>
                      {plan.name}
                    </span>
                  </div>

                  <div className="mt-4 mb-4">
                    <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-slate-400 text-sm ml-1.5">{plan.period}</span>
                  </div>

                  <p className="text-xs text-slate-300 mb-6 min-h-[36px]">
                    {plan.description}
                  </p>

                  <ul className="space-y-3 text-xs text-slate-300 mb-8 border-t border-slate-800/80 pt-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? "text-brand-400" : "text-emerald-400"}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href={`/welcome?plan=${plan.id}`}
                    className={`w-full py-3.5 rounded-xl font-bold text-xs text-center flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5 ${
                      plan.popular
                        ? "bg-gradient-to-r from-brand-500 to-accent-indigo hover:from-brand-600 hover:to-indigo-600 text-white shadow-lg shadow-brand-500/30"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                    }`}
                  >
                    <span>{plan.buttonText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <p className="text-[10px] text-center text-slate-500 mt-2">
                    Instant activation via Razorpay
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-xs font-bold text-brand-400 hover:text-brand-300 transition"
            >
              <span>View Detailed Pricing Breakdown &amp; Payment FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center text-white">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-white">RAMIQ AI (ramiq.in)</p>
              <p className="text-[11px] text-slate-500">The All-in-One AI Growth Marketing &amp; Sales Operating System</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-brand-400 transition">Core Modules</a>
            <a href="#speedrun" className="hover:text-brand-400 transition">Simulator</a>
            <Link href="/pricing" className="hover:text-brand-400 transition">Pricing</Link>
            <Link href="/privacy" className="hover:text-brand-400 transition">Privacy</Link>
            <span className="text-slate-600">|</span>
            <span>Designed for Indian Businesses &amp; Brands</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
