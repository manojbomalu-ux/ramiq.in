export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  buttonText: string;
  popular: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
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
