"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  const handleNavigate = (value: string) => {
    if (!value) return;
    router.push(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-sky-50 to-slate-100 text-slate-900">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex flex-col">
            <span className="text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
              TEAM HEALTH TOOLKIT
            </span>
            <h1 className="text-lg font-semibold text-slate-900">
              Team Health Diagnostic & Conversations
            </h1>
          </div>

          {/* Dropdown Navigation */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-500">Navigate</span>
            <select
              onChange={(e) => handleNavigate(e.target.value)}
              defaultValue=""
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm outline-none transition focus:border-sky-400 focus:ring-1 focus:ring-sky-300"
            >
              <option value="" disabled>
                Choose a page…
              </option>
              <option value="/assessment">Team Health Assessment</option>
              <option value="/conversation-starters">
                Conversation Starter Cards
              </option>
            </select>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="inline-flex rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
          Built for real teams · Simple · Evidence-informed
        </div>

        <h2 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-slate-900">
          Check your team's health.
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
          Use this toolkit to quickly assess trust, alignment, and accountability
          in your team, then spark better conversations with lightweight prompts
          designed for real work settings.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/assessment"
            className="inline-flex items-center justify-center rounded-md bg-sky-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-sky-700"
          >
            Start the Assessment
          </Link>

          <Link
            href="/conversation-starters"
            className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-800"
          >
            View Conversation Cards
          </Link>
        </div>
      </main>
    </div>
  );
}
