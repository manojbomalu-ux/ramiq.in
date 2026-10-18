import type { Metadata } from "next";
import Link from "next/link";
import AuthButton from "@/components/AuthButton";
import {
  CheckCircle2,
  Zap,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Sparkles,
  HelpCircle,
  Building2,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing (INR) | RAMIQ AI — India's AI Growth Marketing Platform",
  description:
    "Transparent Indian Rupee (INR) pricing for RAMIQ AI. Starter at ₹799/mo, Growth Pro at ₹1,999/mo, and Agency Scale at ₹4,999/mo. Instant Razorpay & UPI activation.",
};

const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "₹799",
    period: "/month",
    description: "Perfect for local business owners, consultants, and freelancers in India.",
    features: [
      "500 AI Content & Post Credits",
      "1 Brand Profile & Business Analysis",
      "Competitor Audit (3 Competitors)",
      "RAMIQ Chrome Extension Access",
      "Human-in-the-Loop Safe Queue",
      "UPI, Netbanking & Card Payments via Razorpay",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    id: "growth",
    name: "Growth Pro",
    price: "₹1,999",
    period: "/month",
    description: "Best for Indian startups, growing brands, and active B2B sales teams.",
    features: [
      "2,500 AI Content & Image Credits",
      "3 Brand Workspaces",
      "Deep Competitor Intelligence",
      "Social Media Scheduling & Auto-Publishing",
      "AI Outreach & Sales Prospecting Engine",
      "Custom Brand Voice & Priority Support",
    ],
    buttonText: "Start Free Trial",
    popular: true,
  },
  {
    id: "agency",
    name: "Agency Scale",
    price: "₹4,999",
    period: "/month",
    description: "Designed for Indian agencies, sales teams, and multi-location businesses.",
    features: [
      "10,000 AI Credits + Unlimited Extension Drafts",
      "Unlimited Brand Profiles & 5 Team Seats",
      "Automated Weekly Competitor Tracking",
      "Full Outreach Queue & Lead Scraping",
      "API Access & Dedicated Manager",
    ],
    buttonText: "Contact Sales",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Header */}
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
            <Link href="/" className="hover:text-brand-400 transition-colors">Home</Link>
            <Link href="/#features" className="hover:text-brand-400 transition-colors">Core Modules</Link>
            <Link href="/pricing" className="text-brand-400 font-semibold">Pricing (INR)</Link>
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
      <section className="relative pt-16 pb-16 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-500/15 blur-[140px] pointer-events-none rounded-full" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider">
            <CreditCard className="w-4 h-4 text-brand-400" />
            <span>100% India-Focused Pricing</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Simple, Transparent Plans for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-sky-300 to-indigo-400">
              Indian Businesses
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            All prices in Indian Rupees (INR). No surprise currency conversions or foreign transaction fees. Instant activation powered by Razorpay.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" /> UPI &amp; AutoPay Supported
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" /> GST Invoices Provided
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <CheckCircle2 className="w-4 h-4" /> Cancel Anytime
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section className="py-6 px-6 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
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
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-500 to-accent-indigo text-white px-4 py-1 rounded-full text-[11px] font-extrabold tracking-wide uppercase shadow-lg shadow-brand-500/30">
                  Most Popular for Growing Brands
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold uppercase tracking-wider ${plan.popular ? "text-brand-400" : "text-slate-400"}`}>
                    {plan.name}
                  </span>
                  {plan.popular && (
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-[10px] font-bold">
                      Recommended
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5 mb-4">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-slate-400 text-sm font-medium">
                    {plan.period}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-8 min-h-[36px]">
                  {plan.description}
                </p>

                <div className="border-t border-slate-800/80 pt-6 mb-8">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-4">
                    What&apos;s included:
                  </p>
                  <ul className="space-y-3.5 text-xs text-slate-200">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? "text-brand-400" : "text-emerald-400"}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <Link
                  href={`/welcome?plan=${plan.id}`}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs text-center flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 ${
                    plan.popular
                      ? "bg-gradient-to-r from-brand-500 to-accent-indigo hover:from-brand-600 hover:to-indigo-600 text-white shadow-xl shadow-brand-500/30"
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
      </section>

      {/* Razorpay Trust Banner */}
      <section className="py-16 px-6 max-w-5xl mx-auto w-full">
        <div className="glass-panel rounded-3xl border border-slate-800 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>India-Compliant Payment Infrastructure</span>
            </div>
            <h3 className="text-xl font-bold text-white">
              Secured by Razorpay • UPI, Cards &amp; NetBanking
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              All transactions are encrypted with 256-bit TLS security and comply with RBI payment aggregator guidelines. Support for Google Pay, PhonePe, Paytm, CRED UPI, RuPay, Visa, and Mastercard.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-300">
              ⚡ Instant Credit Credit
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 max-w-4xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="text-brand-400 text-xs font-bold uppercase tracking-widest">Common Questions</span>
          <h2 className="text-3xl font-extrabold text-white mt-2">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Can I pay using UPI apps like PhonePe, GPay, or Paytm?</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              Yes, our Razorpay gateway supports all UPI applications, dynamic QR scan-and-pay, and UPI AutoPay for frictionless recurring subscriptions.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Do you provide GST compliant tax invoices?</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              Yes! Indian businesses and agencies can input their GSTIN during checkout to receive automated tax invoices with GST input tax credit (ITC) claims.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-400 shrink-0" />
              <span>What is the Chrome Extension Human-in-the-Loop Safe Queue?</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              Our Chrome extension uses a 3-second human review step that guarantees physical click actions rather than background bots. This ensures full compliance with LinkedIn terms of service and protects your account from restrictions.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-2">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-brand-400 shrink-0" />
              <span>Can I upgrade or downgrade plans later?</span>
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed pl-6">
              Yes. You can switch between Starter, Growth Pro, and Agency Scale at any time. Your remaining credit balance rolls forward into your updated plan tier.
            </p>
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
            <Link href="/" className="hover:text-brand-400 transition">Home</Link>
            <Link href="/welcome" className="hover:text-brand-400 transition">Start Free Trial</Link>
            <Link href="/pricing" className="text-brand-400 font-semibold">Pricing</Link>
            <Link href="/privacy" className="hover:text-brand-400 transition">Privacy Policy</Link>
            <span className="text-slate-600">|</span>
            <span>Billed in INR for Indian Businesses</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
