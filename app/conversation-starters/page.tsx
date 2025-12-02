"use client";

import { useState } from "react";
import Link from "next/link";

type ThemeId =
  | "all"
  | "psychological-safety"
  | "trust-candor"
  | "alignment"
  | "collaboration"
  | "accountability";

type Card = {
  id: ThemeId;
  label: string;
  tag: string;
  description: string;
  prompts: string[];
};

const CARDS: Card[] = [
  {
    id: "psychological-safety",
    label: "Psychological Safety",
    tag: "Speak up without fear",
    description:
      "Use these prompts to explore how safe people feel sharing ideas, concerns, and mistakes.",
    prompts: [
      "When was the last time someone took a risk in our team? What happened afterward?",
      "What behaviors make it easier—or harder—to speak up in this group?",
      "What is one small change we could make that would make feedback feel safer?",
    ],
  },
  {
    id: "trust-candor",
    label: "Trust & Candor",
    tag: "Honest, constructive feedback",
    description:
      "Focus on how much you trust each other’s intentions and how openly you share hard truths.",
    prompts: [
      "How do team members show that they trust one another in day-to-day work?",
      "Where do misunderstandings usually arise for us?",
      "What type of feedback do we tend to avoid giving—and why?",
    ],
  },
  {
    id: "alignment",
    label: "Alignment & Purpose",
    tag: "Clear goals & success",
    description:
      "Use this card to check whether everyone sees the work and goals in the same way.",
    prompts: [
      "If you had to name our top three priorities for this month, what would they be?",
      "What does success look like for this team in concrete terms?",
      "Where do we feel fuzzy, misaligned, or pulled in different directions?",
    ],
  },
  {
    id: "collaboration",
    label: "Collaboration & Inclusion",
    tag: "How we work together",
    description:
      "Explore who gets heard, how work is shared, and how effectively you collaborate.",
    prompts: [
      "Whose voice gets heard the most in our meetings? Whose voice is missing?",
      "Where are roles or responsibilities unclear or overlapping?",
      "What would make our meetings feel like a better use of time?",
    ],
  },
  {
    id: "accountability",
    label: "Accountability & Follow-Through",
    tag: "Doing what we said we’d do",
    description:
      "Talk about commitments, reliability, and how you handle breakdowns.",
    prompts: [
      "Where do commitments or deadlines most often break down for us?",
      "What does good follow-through look like on this team?",
      "How can we support each other in meeting goals without micromanaging?",
    ],
  },
];

const FILTERS: { id: ThemeId; label: string }[] = [
  { id: "all", label: "All themes" },
  { id: "psychological-safety", label: "Psychological Safety" },
  { id: "trust-candor", label: "Trust & Candor" },
  { id: "alignment", label: "Alignment" },
  { id: "collaboration", label: "Collaboration" },
  { id: "accountability", label: "Accountability" },
];

export default function ConversationStartersPage() {
  const [activeFilter, setActiveFilter] = useState<ThemeId>("all");

  const visibleCards =
    activeFilter === "all"
      ? CARDS
      : CARDS.filter((card) => card.id === activeFilter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-sky-50/40 to-slate-100 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex flex-col">
            <span className="text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
              TEAM HEALTH TOOLKIT
            </span>
            <h1 className="text-lg font-semibold text-slate-900">
              Conversation Starter Cards
            </h1>
          </div>
          <Link
            href="/"
            className="text-xs font-medium text-sky-700 hover:text-sky-800"
          >
            ← Back to homepage
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Intro */}
        <section className="mb-6 max-w-3xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Step 2 · Talk about what matters
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Use one card to guide a focused team conversation.
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Choose a theme that fits your team’s current needs. Ask each
            question in order, listen more than you respond, and end by
            capturing one concrete action you’ll try together.
          </p>
        </section>

        {/* Filters */}
        <section className="mb-6 flex flex-wrap gap-2 text-xs">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full border px-3 py-1.5 transition ${
                activeFilter === filter.id
                  ? "border-sky-500 bg-sky-50 text-sky-800"
                  : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:bg-sky-50/60"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </section>

        {/* Cards */}
        <section className="grid gap-4 md:grid-cols-2">
          {visibleCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    Team Conversation Card
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-slate-900">
                    {card.label}
                  </h3>
                </div>
                <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                  {card.tag}
                </span>
              </div>

              <p className="mb-3 text-xs leading-relaxed text-slate-600">
                {card.description}
              </p>

              <ol className="mt-1 space-y-2 text-xs text-slate-700">
                {card.prompts.map((prompt, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="mt-[2px] text-[11px] font-semibold text-slate-400">
                      {index + 1}.
                    </span>
                    <span>{prompt}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-4 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                Tip: End by agreeing on{" "}
                <span className="font-semibold">one behavior to start</span> and{" "}
                <span className="font-semibold">one behavior to stop</span>{" "}
                this week.
              </div>
            </article>
          ))}
        </section>

        {/* CTA back to assessment */}
        <section className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs">
          <p className="text-slate-600">
            Haven’t run the assessment yet? Get a baseline score first.
          </p>
          <Link
            href="/assessment"
            className="inline-flex items-center justify-center rounded-md border border-sky-500 bg-sky-50 px-4 py-2 text-[11px] font-medium text-sky-800 shadow-sm transition hover:bg-sky-100"
          >
            Go to Team Health Assessment
          </Link>
        </section>
      </main>
    </div>
  );
}
