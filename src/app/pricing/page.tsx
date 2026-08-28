import PublicHeader from "@/components/PublicHeader";
import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for solo creators getting started",
    benefits: ["1 connected platform", "10 scheduled posts", "Basic analytics", "Community support"],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$29",
    description: "Best for growing teams and agencies",
    benefits: ["10 connected platforms", "Unlimited scheduled posts", "Advanced analytics", "Team collaboration", "AI caption generator", "Priority support"],
    cta: "Start Free Trial",
    featured: true,
  },
  {
    name: "Business",
    price: "$79",
    description: "Enterprise-ready social media management",
    benefits: ["Unlimited platforms", "Workflow automation", "Custom reporting", "Dedicated account manager", "API access", "24/7 phone support"],
    cta: "Book Demo",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/pricing" />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">
            Pricing
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">
            Plans designed for every creator and team.
          </h1>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400 leading-8 max-w-xl mx-auto">
            Choose the plan that fits your growth stage and unlock powerful publishing, scheduling, and analytics tools built for modern social media teams.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-8 shadow-sm transition-all ${
                plan.featured
                  ? "border-violet-500 bg-white dark:bg-zinc-900 shadow-lg shadow-violet-500/10 scale-[1.02]"
                  : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                    {plan.name}
                  </p>
                  <p className="mt-1 text-4xl font-bold">
                    {plan.price}
                    <span className="text-base font-medium text-zinc-500 dark:text-zinc-400">/mo</span>
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400 leading-7">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm">
                {plan.benefits.map((benefit) => (
                  <li key={benefit} className="flex gap-3 items-start">
                    <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-zinc-600 dark:text-zinc-400">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all active:scale-95 ${
                  plan.featured
                    ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-700 hover:to-indigo-700 shadow-md shadow-violet-500/20"
                    : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
