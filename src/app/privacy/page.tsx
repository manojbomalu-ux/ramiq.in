import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowLeft,
  Lock,
  EyeOff,
  Server,
  Mail,
  CheckCircle2,
  Cpu,
  Layers,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | RAMIQ AI — AI-Powered Growth Marketing Platform",
  description:
    "Privacy Policy for RAMIQ AI (https://ramiq.in). Learn how we protect customer data, secure AI API transmissions, and ensure LinkedIn ToS compliance.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition"
          >
            <ArrowLeft className="w-4 h-4 text-brand-400" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-400">Strict Data Protection Active</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl mx-auto px-6 py-12 w-full space-y-10">
        {/* Title Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-brand-400" />
            <span>Security &amp; Transparency</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Privacy Policy
          </h1>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Effective Date: October 17, 2026 • Last Updated: October 2026
          </p>
        </div>

        {/* Quick Highlights Grid */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <EyeOff className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">Zero Data Selling</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              We never sell, rent, or monetize your personal information or business research.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">No AI Model Training</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Customer prompts, generated images, and notes are never used to train public foundation AI models.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-white">Encrypted Everywhere</h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              All communications utilize TLS 1.3 encryption in transit and AES-256 at rest.
            </p>
          </div>
        </div>

        {/* Policy Document Card */}
        <div className="glass-panel rounded-3xl border border-slate-800 p-8 sm:p-12 space-y-10 text-slate-300 text-sm leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-400" />
              <span>1. Introduction &amp; Overview</span>
            </h2>
            <p>
              Welcome to <strong>RAMIQ AI</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), available at{" "}
              <a href="https://ramiq.in" className="text-brand-400 underline underline-offset-4">
                https://ramiq.in
              </a>
              . RAMIQ AI is the All-in-One AI Growth Marketing &amp; Sales Operating System designed for local businesses, startups, agencies, consultants, and growing brands in India. Our platform encompasses AI business analysis, high-converting content generation, visual image creation, strategic marketing advice, competitor intelligence, social media scheduling, and our flagship Human-in-the-Loop browser extension.
            </p>
            <p>
              This Privacy Policy explains how we collect, process, store, and protect your information when you access our website, use our Chrome Extension, or interact with our API services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-brand-400" />
              <span>2. Information We Collect &amp; How It Is Used</span>
            </h2>
            <p>We only collect the minimum information required to deliver our prospecting tools:</p>

            <ul className="space-y-2.5 list-disc pl-5 text-xs text-slate-300">
              <li>
                <strong className="text-white">Account &amp; Authentication Details:</strong> When you register via Google Authentication (Firebase Auth), we securely store your email address, user ID, display name, and credit balance in Cloud Firestore.
              </li>
              <li>
                <strong className="text-white">Transient Prospect Information:</strong> When you open RAMIQ alongside a LinkedIn profile, public information (name, headline, company, and public posts) is temporarily read by the Chrome Extension to evaluate ICP fit and generate contextual outreach suggestions. This data is processed in real time and is not permanently aggregated into public lead databases.
              </li>
              <li>
                <strong className="text-white">Credit &amp; Usage Metrics:</strong> We log credit consumption and review timestamps to maintain plan limits, prevent abuse, and provide accurate invoice billing.
              </li>
              <li>
                <strong className="text-white">Billing Information:</strong> Payments in India are handled directly by Razorpay. We never store or process your credit card numbers, CVVs, or bank account credentials on our servers.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-brand-400" />
              <span>3. Zero Data Selling &amp; AI Model Privacy</span>
            </h2>
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-white font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Our AI Privacy Guarantee</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                RAMIQ routes analysis to <strong>Google Gemini 2.5 Flash</strong> and <strong>OpenAI GPT-4o-mini</strong> via enterprise API tiers. Under our enterprise terms:
              </p>
              <ul className="space-y-2 list-disc pl-5 text-xs text-slate-300">
                <li>Your prompts, prospect bios, and drafted messages are <strong className="text-white">NEVER used to train, retrain, or improve</strong> third-party AI models.</li>
                <li>Data sent to AI endpoints is retained only for the transient window necessary to generate the response and detect abuse.</li>
                <li>We do not sell, rent, broker, or trade user data or lead lists to any data aggregators or advertising networks.</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-400" />
              <span>4. Chrome Extension &amp; LinkedIn ToS Compliance</span>
            </h2>
            <p>
              The RAMIQ Chrome Extension operates strictly under Google Chrome&apos;s Manifest V3 security model:
            </p>
            <ul className="space-y-2 list-disc pl-5 text-xs text-slate-300">
              <li>
                <strong className="text-white">ActiveTab Isolation:</strong> The extension only accesses the DOM of the currently active tab when you explicitly trigger the side panel.
              </li>
              <li>
                <strong className="text-white">No Automated Mass-Scraping:</strong> RAMIQ does not perform background web crawling, headless harvesting, or mass unapproved bot interactions.
              </li>
              <li>
                <strong className="text-white">Human-in-the-Loop:</strong> Outreach actions require explicit physical approval by you (the human user), ensuring full compliance with LinkedIn User Agreement §8.2.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-brand-400" />
              <span>5. Security, Infrastructure &amp; Encryption</span>
            </h2>
            <p>
              We implement enterprise-grade technical and organizational safeguards:
            </p>
            <ul className="space-y-2 list-disc pl-5 text-xs text-slate-300">
              <li>All web traffic is enforced over HTTPS using TLS 1.3.</li>
              <li>Database infrastructure is hosted on Google Cloud Platform (Cloud Firestore) with automated role-based access rules and AES-256 encryption at rest.</li>
              <li>Serverless route handlers run on Vercel&apos;s isolated edge and compute environments with zero persistent disk logging of prospect contents.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-brand-400" />
              <span>6. Data Retention &amp; Your Rights</span>
            </h2>
            <p>
              You maintain full ownership of your data. You may at any time:
            </p>
            <ul className="space-y-2 list-disc pl-5 text-xs text-slate-300">
              <li>Request an export of your account details and transaction history.</li>
              <li>Request complete and permanent deletion of your Firebase account and profile record.</li>
              <li>Uninstall the Chrome Extension at any time with a single click in Chrome settings.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="space-y-3 border-t border-slate-800 pt-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-400" />
              <span>7. Contact Support &amp; Privacy Inquiries</span>
            </h2>
            <p>
              If you have any questions, concerns, or data deletion requests regarding this Privacy Policy, please contact our privacy compliance team directly:
            </p>
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">RAMIQ Privacy &amp; Legal Desk</p>
                <a
                  href="mailto:support@ramiq.in"
                  className="text-sm font-bold text-brand-400 hover:text-brand-300 transition"
                >
                  support@ramiq.in
                </a>
              </div>
              <a
                href="mailto:support@ramiq.in"
                className="px-4 py-2 rounded-lg bg-brand-500/10 hover:bg-brand-500/20 text-brand-300 border border-brand-500/30 text-xs font-semibold transition"
              >
                Send Email
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 px-6 mt-12">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 RAMIQ AI (ramiq.in). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-brand-400 transition">Home</Link>
            <Link href="/pricing" className="hover:text-brand-400 transition">Pricing</Link>
            <Link href="/welcome" className="hover:text-brand-400 transition">Start Free Trial</Link>
            <span className="text-slate-600">|</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              GDPR &amp; DPDP Aligned
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
