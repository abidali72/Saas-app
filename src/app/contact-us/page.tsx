import PublicHeader from "@/components/PublicHeader";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
      <PublicHeader currentPath="/contact-us" />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_0.7fr] items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-violet-600 dark:text-violet-400">Get in touch</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight">We&apos;re here to help your team succeed.</h1>
            <p className="mt-6 text-zinc-600 dark:text-zinc-300 leading-8">Have a question about plans, integrations, or partnerships? Send us a message and our customer success team will respond within one business day.</p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 mb-4">
                  <Mail className="h-5 w-5" />
                </div>
                <p className="font-semibold">Email support</p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">support@socialsync.app</p>
              </div>
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 mb-4">
                  <Phone className="h-5 w-5" />
                </div>
                <p className="font-semibold">Phone</p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">+1 (800) 567-8901</p>
              </div>
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300 mb-4">
                  <MapPin className="h-5 w-5" />
                </div>
                <p className="font-semibold">Office</p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">San Francisco, CA</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-2xl font-semibold mb-4">Send a message</h2>
            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Name</label>
                <input className="mt-2 w-full rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email</label>
                <input className="mt-2 w-full rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Message</label>
                <textarea rows={6} className="mt-2 w-full rounded-3xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/10 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" placeholder="Tell us how we can help" />
              </div>
              <button type="button" className="w-full rounded-3xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 hover:bg-violet-700 transition">Send message</button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
