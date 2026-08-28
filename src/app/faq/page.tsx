import PublicHeader from "@/components/PublicHeader";

const faqs = [
  {
    question: "What platforms can I connect with SocialSync?",
    answer: "SocialSync supports Facebook Pages, Instagram Business, LinkedIn Pages, X, TikTok, Pinterest, YouTube, and more through our unified integration layer.",
  },
  {
    question: "Can I schedule posts for multiple channels at once?",
    answer: "Yes. Create a post, select your platforms, and schedule it across all chosen channels with a single workflow.",
  },
  {
    question: "Do you offer team collaboration features?",
    answer: "Absolutely. Invite teammates, assign roles, manage permissions, and review activity logs from the dashboard.",
  },
  {
    question: "Is there a free plan available?",
    answer: "Yes. Our Free plan is ideal for solo creators and small teams that want to try core scheduling and publishing features.",
  },
  {
    question: "How does the AI caption generator work?",
    answer: "Our AI helps you generate platform-optimized captions, hashtags, and suggestions to increase reach and engagement.",
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/faq" />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">FAQ</p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">Frequently asked questions.</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300 leading-8">Everything you need to know about onboarding, publishing, analytics, and team management.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-[2rem] border border-zinc-200 bg-white p-6 [&_summary::-webkit-details-marker]:hidden dark:border-zinc-800 dark:bg-zinc-900"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {item.question}
                <span className="text-violet-500 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-7">{item.answer}</p>
            </details>
          ))}
        </div>
      </main>
    </div>
  );
}
