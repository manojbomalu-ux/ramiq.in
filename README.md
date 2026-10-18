# RAMIQ (ramiq.in) — B2B AI Prospecting Chrome Extension & Next.js MVP

> **100% LinkedIn ToS-Compliant Prospecting featuring a "Human-in-the-Loop" 3-second review queue.**

---

## ⚡ Key Highlights
- **Hybrid AI Architecture:** 
  - **Google Gemini 2.5 Flash:** Sub-250ms latency profile research, ICP fit scoring (0–100%), and conversation signal extraction.
  - **OpenAI GPT-4o-mini:** Persuasive, human-sounding connection note drafting strictly under 300 characters.
- **3-Second Review Queue:** Eliminates headless bot fingerprinting. Gives SDRs and founders supersonic review velocity while ensuring all actions stem from intentional human clicks.
- **Chrome Manifest V3 Sidepanel:** Lives natively alongside LinkedIn profiles and Sales Navigator.
- **India-Ready Payments:** Razorpay integration for INR pricing (Pro Plan ₹1,499/mo, Growth Plan ₹3,999/mo) with automated webhook verification.
- **Firebase Auth & Firestore:** Real-time credit metering, user profiles, and onboarding balance.

---

## 📂 Project Structure

```text
ramiq/
├── package.json                   # Dependencies: Next.js, Firebase, Razorpay, Lucide, Tailwind
├── tailwind.config.js             # Brand styling & progress bar animations
├── tsconfig.json                  # TypeScript configuration
├── postcss.config.js              # PostCSS plugins
├── .env.example                   # Environment configuration guide
├── extension/                     # Chrome Extension (Manifest V3)
│   ├── manifest.json              # Sidepanel & activeTab permissions
│   ├── background.js              # Service worker & DOM scraper
│   ├── sidepanel.html             # Sleek sidepanel root UI
│   ├── sidepanel.css              # Dark theme high-contrast styling
│   └── sidepanel.js               # 3s review queue logic & keyboard hotkeys
└── src/
    ├── app/
    │   ├── layout.tsx             # Root layout with SEO metadata
    │   ├── globals.css            # Dark theme styles & glassmorphism
    │   ├── page.tsx               # Landing page (ramiq.in) with speedrun simulator & INR pricing
    │   ├── welcome/page.tsx       # Post-install onboarding & +50 free credits claim
    │   └── api/
    │       ├── generate-draft/route.ts    # Dual-brain AI endpoint (Gemini + OpenAI)
    │       └── webhooks/razorpay/route.ts # Razorpay signature verification & plan upgrade
    └── lib/
        └── firebase.ts            # Firebase client initialization & credit deductions
```

---

## 🚀 Quickstart Guide

### 1. Run the Next.js Web App
```bash
cd ramiq
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the landing page with the interactive 3-second speedrun simulator.

### 2. Load the Chrome Extension into Google Chrome
1. Open Google Chrome and navigate to `chrome://extensions`.
2. Toggle on **Developer mode** in the top right corner.
3. Click **Load unpacked**.
4. Select the folder: `D:\ramiq\extension`.
5. Pin the **RAMIQ** extension to your toolbar.
6. Click the RAMIQ icon or press <kbd>Alt</kbd> + <kbd>R</kbd> on any LinkedIn profile to open the sidepanel review queue!

---

## 🛡️ LinkedIn ToS Compliance Protocol
Traditional automation extensions (e.g. Dux-Soup, Octopus) use headless scripts and synthetic events that trigger LinkedIn's bot detection algorithms, leading to account restrictions. 

RAMIQ follows the **Human-in-the-Loop (HITL)** architecture:
1. **Passive Inspection:** AI extracts public profile details inside the Chrome Sidepanel sandbox.
2. **Human Oversight:** The user reviews the ICP score and customized draft during the 3-second countdown.
3. **Physical User Event:** Every action requires a verified physical interaction (mouse click or spacebar) by the human user.
