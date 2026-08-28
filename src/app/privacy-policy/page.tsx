import PublicHeader from "@/components/PublicHeader";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/privacy-policy" />
      <main className="max-w-5xl mx-auto px-6 py-16 space-y-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">Privacy policy</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">Privacy first, always.</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300 leading-8">SocialSync is committed to keeping your data secure, private, and transparent. This privacy policy explains how we collect and use information as part of our service.</p>
        </div>

        <section className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-2xl font-semibold">What we collect</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">We collect account information, profile details, app preferences, and any content you create through our platform. We never sell your data.</p>
        </section>

        <section className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-2xl font-semibold">How we use your data</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">Your data is used to power scheduling, analytics, integrations, and personalized recommendations. We use secure storage and strong authorization controls to protect access.</p>
        </section>

        <section className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-2xl font-semibold">Third-party services</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">We work with trusted partners for authentication, email, analytics, and payments. Third-party access is limited to what is necessary to provide the service.</p>
        </section>
      </main>
    </div>
  );
}
