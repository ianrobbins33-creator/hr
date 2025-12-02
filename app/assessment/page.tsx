"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

type Question = {
  id: string;
  category: string;
  text: string;
};

const QUESTIONS: Question[] = [
  {
    id: "q1",
    category: "Psychological Safety",
    text: "Team members feel safe speaking up, even when they are unsure or might be wrong.",
  },
  {
    id: "q2",
    category: "Psychological Safety",
    text: "Mistakes are treated as opportunities to learn rather than reasons to blame.",
  },
  {
    id: "q3",
    category: "Trust & Candor",
    text: "Team members generally believe others have positive intentions.",
  },
  {
    id: "q4",
    category: "Trust & Candor",
    text: "People give honest feedback, even when it is uncomfortable.",
  },
  {
    id: "q5",
    category: "Alignment & Purpose",
    text: "We have a shared understanding of our team’s goals.",
  },
  {
    id: "q6",
    category: "Alignment & Purpose",
    text: "Everyone knows what success looks like for this team.",
  },
  {
    id: "q7",
    category: "Collaboration & Inclusion",
    text: "All voices are included in discussions and decision-making.",
  },
  {
    id: "q8",
    category: "Collaboration & Inclusion",
    text: "Roles and responsibilities are clear and understood.",
  },
  {
    id: "q9",
    category: "Accountability & Follow-Through",
    text: "Team members reliably follow through on their commitments.",
  },
  {
    id: "q10",
    category: "Accountability & Follow-Through",
    text: "We address tensions or conflict respectfully and in a timely way.",
  },
];

type Responses = Record<string, number>;

function interpretScore(score: number) {
  if (score >= 42) {
    return {
      label: "Excellent",
      description:
        "Your team appears to have strong trust, clarity, and accountability. Focus on sustaining these habits and sharing what’s working with others.",
      color: "text-emerald-700 bg-emerald-50 border-emerald-200",
    };
  }
  if (score >= 34) {
    return {
      label: "Healthy",
      description:
        "Overall team health is solid with a few growth areas. Use conversation starter cards to target specific themes that scored lower.",
      color: "text-sky-700 bg-sky-50 border-sky-200",
    };
  }
  if (score >= 26) {
    return {
      label: "Developing",
      description:
        "There are meaningful friction points around trust, clarity, or follow-through. Choose one or two themes to focus on as a team.",
      color: "text-amber-700 bg-amber-50 border-amber-200",
    };
  }
  return {
    label: "Stressed",
    description:
      "Your team may be experiencing low trust, unclear expectations, or unresolved conflict. Consider using the tool with a facilitator and starting with small, honest conversations.",
    color: "text-rose-700 bg-rose-50 border-rose-200",
  };
}

export default function AssessmentPage() {
  const [responses, setResponses] = useState<Responses>(() =>
    QUESTIONS.reduce((acc, q) => {
      acc[q.id] = 0; // 0 = not answered yet
      return acc;
    }, {} as Responses)
  );
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalScore = Object.values(responses).reduce(
    (sum, val) => sum + val,
    0
  );

  const allAnswered = Object.values(responses).every((v) => v >= 1 && v <= 5);
  const interpretation =
    submitted && allAnswered ? interpretScore(totalScore) : null;

  const handleChange = (id: string, value: number) => {
    setResponses((prev) => ({
      ...prev,
      [id]: value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!allAnswered) {
      setError("Please answer all questions before submitting.");
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setError(null);
  };

  const handleReset = () => {
    setResponses(
      QUESTIONS.reduce((acc, q) => {
        acc[q.id] = 0;
        return acc;
      }, {} as Responses)
    );
    setSubmitted(false);
    setError(null);
  };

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
              Team Health Assessment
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
        <section className="mb-8 max-w-3xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Step 1 · Rate your team
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Rate 10 statements from 1–5.
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Answer as honestly as you can based on how your team actually works
            today. Use the scale below:
          </p>
          <p className="text-xs text-slate-500">
            <span className="font-semibold">1</span> = Strongly disagree ·{" "}
            <span className="font-semibold">3</span> = Neutral ·{" "}
            <span className="font-semibold">5</span> = Strongly agree
          </p>
        </section>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]"
        >
          {/* Questions */}
          <div className="space-y-4">
            {QUESTIONS.map((q, index) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white/80 p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      {q.category}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900">
                      {index + 1}. {q.text}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <label
                      key={value}
                      className={`flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 transition ${
                        responses[q.id] === value
                          ? "border-sky-500 bg-sky-50 text-sky-800"
                          : "border-slate-200 bg-white hover:border-sky-300 hover:bg-sky-50/60"
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={value}
                        className="hidden"
                        onChange={() => handleChange(q.id, value)}
                        checked={responses[q.id] === value}
                      />
                      <span className="text-xs font-medium">{value}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Score Panel */}
          <aside className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white/90 p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">
                Your team score
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Complete all items, then click{" "}
                <span className="font-semibold">Calculate score</span>.
              </p>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-slate-900">
                  {submitted && allAnswered ? totalScore : "--"}
                </span>
                <span className="text-xs text-slate-500">/ 50</span>
              </div>

              {interpretation && (
                <div
                  className={`mt-4 rounded-lg border px-3 py-3 text-xs leading-relaxed ${interpretation.color}`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide">
                    Team Health: {interpretation.label}
                  </p>
                  <p className="mt-1">{interpretation.description}</p>
                </div>
              )}

              {error && (
                <p className="mt-3 text-xs font-medium text-rose-600">
                  {error}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center rounded-md bg-sky-600 px-4 py-2.5 text-xs font-medium text-white shadow-sm transition hover:bg-sky-700"
                >
                  Calculate score
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex flex-1 items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-slate-400"
                >
                  Reset
                </button>
              </div>

              {/* Extra buttons shown only after a successful submit */}
              {interpretation && (
                <div className="mt-4 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center rounded-md border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-medium text-sky-800 shadow-sm transition hover:border-sky-300 hover:bg-sky-100"
                  >
                    Retake assessment
                  </button>

                  <Link
                    href="/conversation-starters"
                    className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2.5 text-xs font-medium text-slate-50 shadow-sm transition hover:bg-slate-800"
                  >
                    Go to conversation cards
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-[11px] leading-relaxed text-slate-600">
              <p className="font-semibold text-slate-800">How to use this</p>
              <p className="mt-1">
                After scoring, share the results with your team and choose one
                theme (e.g., psychological safety or accountability) to explore
                using the{" "}
                <Link
                  href="/conversation-starters"
                  className="font-medium text-sky-700 hover:text-sky-800"
                >
                  conversation starter cards
                </Link>
                .
              </p>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}
