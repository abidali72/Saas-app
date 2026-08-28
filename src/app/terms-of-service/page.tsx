import PublicHeader from "@/components/PublicHeader";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/terms-of-service" />
      <main className="max-w-5xl mx-auto px-6 py-16 space-y-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">Terms of service</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">Use SocialSync with confidence.</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300 leading-8">These terms govern your use of SocialSync, including your access to the platform, account obligations, and service rules.</p>
        </div>

        <section className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-2xl font-semibold">Account terms</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">Users are responsible for maintaining accurate account information and safeguarding credentials. You may not share your login with unauthorized parties.</p>
        </section>

        <section className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-2xl font-semibold">Service usage</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">SocialSync is provided for social media publishing, analytics, and collaboration. You agree not to use the service for unlawful activity or to violate platform policies.</p>
        </section>

        <section className="space-y-6 rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-2xl font-semibold">Billing and payments</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-7">Subscription payments are processed securely. Cancellations follow our billing terms and any pro-rated credits are subject to plan policies.</p>
        </section>
      </main>
    </div>
  );
}
