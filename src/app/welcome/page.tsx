"use client";

import React, { useState } from "react";
import Link from "next/link";
import AuthButton from "@/components/AuthButton";
import {
  Gift,
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowRight,
  Pin,
  ExternalLink,
  Sliders,
  Send,
  ShieldCheck,
  CreditCard,
  Copy,
  Check,
} from "lucide-react";

export default function WelcomePage() {
  const [creditsClaimed, setCreditsClaimed] = useState(false);
  const [totalCredits, setTotalCredits] = useState(25);
  const [icpTitle, setIcpTitle] = useState("Founders, VP of Sales, Head of Growth");
  const [icpIndustry, setIcpIndustry] = useState("B2B SaaS, IT Services, Agency");
  const [preferredTone, setPreferredTone] = useState<"value_first" | "witty" | "direct">("value_first");
  const [savedSettings, setSavedSettings] = useState(false);

  // Live test draft state
  const [testLeadName, setTestLeadName] = useState("Kunal Shah");
  const [testLeadRole, setTestLeadRole] = useState("Founder & CEO");
  const [testLeadCompany, setTestLeadCompany] = useState("CRED / QED Innovations");
  const [testLeadPost, setTestLeadPost] = useState("Building high-trust digital behavior in India requires zero-friction UX.");
  const [generatedDraft, setGeneratedDraft] = useState<any>(null);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleClaimCredits = () => {
    setCreditsClaimed(true);
    setTotalCredits((prev) => prev + 50);
  };

  const handleSaveIcp = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSettings(true);
    setTimeout(() => setSavedSettings(false), 3000);
  };

  const handleRunTestDraft = async () => {
    setLoadingDraft(true);
    try {
      const res = await fetch("/api/generate-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prospectName: testLeadName,
          prospectTitle: testLeadRole,
          company: testLeadCompany,
          recentPost: testLeadPost,
          icpCriteria: `${icpTitle} in ${icpIndustry}`,
          tone: preferredTone,
          connectionNoteOnly: true,
        }),
      });

      const data = await res.json();
      setGeneratedDraft(data);
    } catch (err) {
      console.error("Test draft failed", err);
    } finally {
      setLoadingDraft(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Header */}
      <header className="glass-panel border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-accent-indigo flex items-center justify-center shadow-lg shadow-brand-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              RAMIQ<span className="text-brand-400 text-xs px-2 py-0.5 rounded-full bg-brand-500/10 ml-1 border border-brand-500/20">Onboarding</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-slate-300">
                Balance: <strong className="text-white font-bold">{totalCredits} Credits</strong>
              </span>
            </div>
            <AuthButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full space-y-12">
        {/* Welcome Banner & Free Credits Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900/60 via-slate-900 to-indigo-950/60 border border-brand-500/30 p-8 sm:p-10 shadow-2xl">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold mb-3">
                <Gift className="w-3.5 h-3.5" />
                <span>Welcome Bonus Unlocked</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome to RAMIQ! Let&apos;s Set Up Your Workflow.
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-2 max-w-xl">
                Claim your 50 free credits, pin the Chrome Extension, and define your ICP to start sending supersonic, 100% compliant messages.
              </p>
            </div>

            <button
              onClick={handleClaimCredits}
              disabled={creditsClaimed}
              className={`shrink-0 px-6 py-4 rounded-xl font-bold text-sm flex items-center gap-2.5 shadow-xl transition-all ${
                creditsClaimed
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 cursor-default"
                  : "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 shadow-amber-500/25 transform hover:-translate-y-0.5"
              }`}
            >
              {creditsClaimed ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>50 Bonus Credits Claimed!</span>
                </>
              ) : (
                <>
                  <Gift className="w-5 h-5 text-slate-950" />
                  <span>Claim +50 Free Bonus Credits</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3 Step Setup Guide */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-sm">
              1
            </div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Pin className="w-4 h-4 text-brand-400" />
              <span>Pin Extension to Chrome</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Click the Chrome puzzle piece icon <span className="text-slate-200">🧩</span> in your browser top bar, find <strong className="text-white">RAMIQ</strong>, and click the Pin icon.
            </p>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300">
              💡 Press <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-white font-mono">Alt + R</kbd> on any LinkedIn profile to pop open the 3-second review panel!
            </div>
          </div>

          {/* Step 2 */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-sm">
              2
            </div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              <span>Calibrate Target ICP</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Define your sweet-spot decision makers below. Google Gemini 2.5 Flash will automatically score every profile you visit against these criteria.
            </p>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300">
              🎯 High ICP scores (&gt;85%) are highlighted in green with customized icebreakers.
            </div>
          </div>

          {/* Step 3 */}
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm">
              3
            </div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Start 3s Speedrun</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Visit LinkedIn Sales Navigator or regular search. RAMIQ opens in the side panel. Hit <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-white font-mono">Space</kbd> to approve, or <kbd className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-white font-mono">Esc</kbd> to skip.
            </p>
            <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>100% human-in-the-loop safety</span>
            </div>
          </div>
        </div>

        {/* ICP Configuration Form */}
        <div className="glass-panel rounded-2xl p-8 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Your Target ICP Configuration</h2>
              <p className="text-xs text-slate-400 mt-1">
                RAMIQ uses these parameters when evaluating leads on LinkedIn.
              </p>
            </div>
            {savedSettings && (
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                Settings Saved!
              </span>
            )}
          </div>

          <form onSubmit={handleSaveIcp} className="grid sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Target Job Titles / Personas
              </label>
              <input
                type="text"
                value={icpTitle}
                onChange={(e) => setIcpTitle(e.target.value)}
                placeholder="e.g. Founder, VP Sales, Head of Demand Gen"
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Target Industry / Company Type
              </label>
              <input
                type="text"
                value={icpIndustry}
                onChange={(e) => setIcpIndustry(e.target.value)}
                placeholder="e.g. B2B SaaS, IT Services, FinTech"
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Preferred Outreach Tone
              </label>
              <select
                value={preferredTone}
                onChange={(e) => setPreferredTone(e.target.value as any)}
                className="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
              >
                <option value="value_first">Value-First (Problem &amp; solution oriented)</option>
                <option value="witty">Witty (Conversational, punchy, peer-to-peer)</option>
                <option value="direct">Direct (Crisp, under 35 words)</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs transition"
              >
                Save ICP Preferences
              </button>
            </div>
          </form>
        </div>

        {/* Live Test AI Generator Sandbox */}
        <div className="glass-panel rounded-2xl p-8 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-400" />
                <span>Test Drive RAMIQ&apos;s Hybrid AI Engine</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Enter any sample prospect to generate an ICP score &amp; &lt;300 char LinkedIn connection draft right now.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Prospect Name</label>
              <input
                type="text"
                value={testLeadName}
                onChange={(e) => setTestLeadName(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Title</label>
              <input
                type="text"
                value={testLeadRole}
                onChange={(e) => setTestLeadRole(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Company</label>
              <input
                type="text"
                value={testLeadCompany}
                onChange={(e) => setTestLeadCompany(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1">Recent Post / Signal (Optional)</label>
            <input
              type="text"
              value={testLeadPost}
              onChange={(e) => setTestLeadPost(e.target.value)}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-brand-500"
            />
          </div>

          <button
            onClick={handleRunTestDraft}
            disabled={loadingDraft}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-accent-indigo hover:from-brand-600 hover:to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20 transition disabled:opacity-50"
          >
            {loadingDraft ? (
              <span>Running Gemini 2.5 Flash &amp; GPT-4o-mini...</span>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>Generate ICP Score &amp; Note Draft</span>
              </>
            )}
          </button>

          {/* Result Output */}
          {generatedDraft && (
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs">
                    {generatedDraft.icpScore}% ICP Match ({generatedDraft.fitLevel})
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Engine: {generatedDraft.engine} ({generatedDraft.latencyMs}ms)
                  </span>
                </div>
                <button
                  onClick={() => handleCopy(generatedDraft.draftMessage)}
                  className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-semibold"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied!" : "Copy Note"}</span>
                </button>
              </div>

              <div className="text-xs text-slate-300 italic bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                &quot;{generatedDraft.icpReasoning}&quot;
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                  <span>Connection Draft:</span>
                  <span className={generatedDraft.characterCount <= 300 ? "text-emerald-400" : "text-rose-400"}>
                    {generatedDraft.characterCount} / 300 chars
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 leading-relaxed font-sans">
                  {generatedDraft.draftMessage}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 px-6 mt-12">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 RAMIQ AI (ramiq.in). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-brand-400 transition">Home</Link>
            <Link href="/pricing" className="hover:text-brand-400 transition">Pricing</Link>
            <Link href="/privacy" className="hover:text-brand-400 transition">Privacy Policy</Link>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% LinkedIn ToS Safe
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
