# Ramiq — AI Marketing Platform for Indian Startups

**Generate, Schedule, Publish & Grow with AI**

Ramiq is an AI-powered marketing platform designed specifically for Indian startups. It helps you create, schedule, and publish LinkedIn content using AI, with built-in analytics and subscription billing.

## Features

### Core Features (Phase 1-3)
- **AI Post Generation** — Generate LinkedIn posts using Anthropic Claude with structured outputs
- **Brand Voice** — Define your startup's unique voice and tone
- **Content Calendar** — Visual monthly calendar with drag-and-drop scheduling
- **30-Day Plan Generator** — AI-generated monthly content plans
- **LinkedIn OAuth** — Secure account connection with PKCE and token encryption
- **Publishing Worker** — Reliable scheduled publishing with retry/backoff and copy-post fallback

### Analytics & Billing (Phase 4)
- **Analytics Dashboard** — Impressions, clicks, engagement, CTR, top/bottom posts
- **Performance Breakdown** — By post type, language, and time period (7d/30d/90d)
- **AI Performance Summaries** — Weekly insights on what worked and recommendations
- **Razorpay Subscriptions** — Starter (₹999/mo) and Growth (₹2999/mo) plans
- **Plan Limits** — Generation, post, and connected account limits per plan
- **Settings Page** — Subscription management with upgrade/cancel flows

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16.4.3 (App Router, React 19, Turbopack) |
| Styling | Tailwind CSS v4 (@import "tailwindcss", @theme inline) |
| Database | Supabase (PostgreSQL, Auth, Storage) with RLS |
| AI | Anthropic Claude SDK v1.3+ (messages.parse, zodOutputFormat) |
| Billing | Razorpay (subscriptions, webhooks) |
| Scheduling | pg_cron (Supabase) / Vercel Cron |
| Validation | Zod + React Hook Form |
| UI | Radix UI primitives + custom components |

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Auth route group (login, signup)
│   ├── (dashboard)/      # Dashboard route group
│   │   ├── dashboard/    # Main dashboard pages
│   │   │   ├── page.tsx           # Overview dashboard
│   │   │   ├── create/            # Post creation with AI
│   │   │   ├── calendar/          # Content calendar
│   │   │   ├── analytics/         # Analytics dashboard
│   │   │   └── settings/          # Profile & subscription
│   │   └── layout.tsx    # Dashboard layout with sidebar
│   ├── onboarding/       # Onboarding flow (outside dashboard group)
│   ├── api/              # API routes
│   │   ├── generate/     # AI generation endpoints
│   │   ├── auth/linkedin/ # LinkedIn OAuth
│   │   ├── billing/      # Razorpay subscription endpoints
│   │   ├── analytics/    # Analytics workers
│   │   ├── webhooks/razorpay/ # Razorpay webhook handler
│   │   └── worker/publish/   # Scheduled publishing worker
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/
│   ├── ui/               # Reusable UI components
│   └── layout/           # Layout components (sidebar, header)
├── lib/
│   ├── supabase/         # Supabase clients (server, browser, admin)
│   ├── crypto.ts         # AES-256-GCM encryption
│   ├── razorpay.ts       # Razorpay client & utilities
│   ├── anthropic.ts      # Anthropic client
│   └── usage.ts          # Plan limit checking
├── actions/              # Server Actions
└── types/                # TypeScript types
```

## Getting Started

### Prerequisites

- Node.js 20+
- Supabase account
- Anthropic API key
- Razorpay account (for billing)
- LinkedIn Developer App (for OAuth)

### Environment Variables

Copy `.env.local.example` to `.env.local` and fill in:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Anthropic
ANTHROPIC_API_KEY=your-anthropic-key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# LinkedIn OAuth
LINKEDIN_CLIENT_ID=your-linkedin-client-id
LINKEDIN_CLIENT_SECRET=your-linkedin-client-secret
LINKEDIN_REDIRECT_URI=http://localhost:3000/api/auth/linkedin/callback

# Encryption (generate: openssl rand -base64 32)
ENCRYPTION_KEY=your-32-byte-base64-key

# Razorpay
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-key-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret
RAZORPAY_PLAN_STARTER_ID=plan_xxx_starter
RAZORPAY_PLAN_GROWTH_ID=plan_xxx_growth

# Cron Secrets (generate secure random strings)
CRON_SECRET_ANALYTICS=your-analytics-cron-secret
CRON_SECRET_LINKEDIN_FETCH=your-linkedin-fetch-secret
CRON_SECRET_AI_SUMMARY=your-ai-summary-secret
WORKER_SECRET=your-worker-secret
```

### Database Setup

Run Supabase migrations:

```bash
supabase db push
```

Or apply manually in order:
1. `supabase/migrations/0001_initial.sql`
2. `supabase/migrations/0002_oauth_and_publishing.sql`
3. `supabase/migrations/0003_analytics_and_billing.sql`
4. `supabase/migrations/0004_pg_cron_schedules.sql`

### Install & Run

```bash
npm install --legacy-peer-deps
npm run dev
```

Visit `http://localhost:3000`

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repo to Vercel
2. Add all environment variables
3. Deploy

### Supabase Edge Functions (for Cron)

For production cron jobs, use:
- **Vercel Cron** — `vercel.json` with cron schedules
- **Supabase pg_cron** — Enable pg_cron extension and run migration 0004
- **GitHub Actions** — Scheduled workflows calling API endpoints

### Razorpay Webhook

Set webhook URL in Razorpay Dashboard:
```
https://your-domain.com/api/webhooks/razorpay
```

Events to subscribe:
- `subscription.activated`
- `subscription.charged`
- `subscription.cancelled`
- `subscription.paused`
- `subscription.resumed`
- `subscription.completed`
- `subscription.halted`

## Plan Limits

| Feature | Free | Starter (₹999/mo) | Growth (₹2999/mo) |
|---------|------|-------------------|-------------------|
| AI Generations/mo | 10 | 50 | 200 |
| Posts/mo | 30 | 100 | 500 |
| LinkedIn Accounts | 1 | 2 | 5 |
| Analytics | ❌ | ✅ | ✅ |
| AI Summaries | ❌ | ✅ | ✅ |
| Scheduling | ✅ | ✅ | ✅ |
| Priority Support | ❌ | ❌ | ✅ |

## Development

### Commands

```bash
npm run dev        # Start dev server with Turbopack
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # TypeScript check
```

### Code Style

- TypeScript strict mode
- ESLint + Prettier
- Server Components by default
- Server Actions for mutations
- Zod for validation

## Security

- **RLS Policies** — Multi-tenant data isolation via `startup_id`
- **Token Encryption** — AES-256-GCM for LinkedIn access/refresh tokens
- **PKCE OAuth** — Secure LinkedIn authorization flow
- **Webhook Verification** — HMAC-SHA256 signature validation
- **Server-only Secrets** — Service role key never exposed to client

## DPDP Compliance (India)

- Minimal data collection
- User consent for data processing
- Right to access/delete data
- Data localization via Supabase (Mumbai region)
- Privacy Policy & Terms of Service (Phase 5)

## License

MIT — Built for Indian startups to grow with AI.