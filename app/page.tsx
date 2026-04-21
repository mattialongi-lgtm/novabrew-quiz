"use client";

import { useMemo, useState } from "react";
import { personalities, questions, type PersonalityKey } from "./quiz-data";

type Stage = "intro" | "quiz" | "result";

type ScoreState = Record<PersonalityKey, number>;

const initialScores: ScoreState = {
  "Bold Explorer": 0,
  "Smooth Operator": 0,
  "Cozy Classic": 0,
  "Wild Card": 0,
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<ScoreState>(initialScores);
  const [tieBreaker, setTieBreaker] = useState<PersonalityKey[]>([]);

  const totalQuestions = questions.length;

  const results = useMemo(() => {
    const ranking = Object.entries(scores).sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];

      const bTieIndex = tieBreaker.lastIndexOf(b[0] as PersonalityKey);
      const aTieIndex = tieBreaker.lastIndexOf(a[0] as PersonalityKey);
      return bTieIndex - aTieIndex;
    }) as [PersonalityKey, number][];

    const [primaryKey, secondaryKey] = ranking.map(([key]) => key);

    return {
      primary: personalities[primaryKey],
      secondary: personalities[secondaryKey],
      scoreText: `${scores[primaryKey]} of ${totalQuestions} answers matched ${primaryKey}.`,
    };
  }, [scores, tieBreaker, totalQuestions]);

  const handleStart = () => {
    setStage("quiz");
    setCurrentQuestion(0);
    setScores(initialScores);
    setTieBreaker([]);
  };

  const handleAnswer = (personality: PersonalityKey) => {
    setScores((prev) => ({
      ...prev,
      [personality]: prev[personality] + 1,
    }));
    setTieBreaker((prev) => [...prev, personality]);

    if (currentQuestion === totalQuestions - 1) {
      setStage("result");
      return;
    }

    setCurrentQuestion((prev) => prev + 1);
  };

  const progressPercent =
    stage === "quiz" ? ((currentQuestion + 1) / totalQuestions) * 100 : 0;

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.65)_0,_transparent_28%),radial-gradient(circle_at_top_right,_rgba(255,187,120,0.28)_0,_transparent_24%),linear-gradient(180deg,_#fff7ef_0%,_#ffd8bf_55%,_#ffc4ae_100%)] px-4 py-6 text-stone-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col justify-between gap-8 rounded-[2rem] border border-white/60 bg-white/65 p-5 shadow-[0_24px_80px_rgba(133,78,48,0.18)] backdrop-blur md:p-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold tracking-[0.24em] text-orange-500 uppercase shadow-sm">
              <span>NovaBrew</span>
              <span className="text-[0.65rem] text-stone-400">Coffee Taste Profile</span>
            </p>
            <h1 className="mt-4 max-w-xl text-4xl font-black leading-none tracking-[-0.04em] text-stone-900 sm:text-5xl">
              Find the coffee personality that actually fits you.
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3 self-start md:self-auto">
            {Object.values(personalities).map((profile) => (
              <div
                key={profile.title}
                className="rounded-[1.35rem] bg-white/90 px-4 py-3 shadow-[0_8px_24px_rgba(206,124,85,0.12)]"
              >
                <div className="text-xl">{profile.emoji}</div>
                <div className="mt-2 text-sm font-bold">{profile.title}</div>
              </div>
            ))}
          </div>
        </header>

        <section className="grid flex-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,_rgba(255,251,246,0.98)_0%,_rgba(255,244,236,0.95)_100%)] p-6 shadow-[0_20px_50px_rgba(154,96,66,0.12)] sm:p-8">
            <div className="absolute -right-12 -top-10 h-40 w-40 rounded-full bg-orange-200/60 blur-2xl" />
            <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-emerald-200/60 blur-2xl" />

            {stage === "intro" && (
              <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-500">
                    Warm, playful, and built for sharing
                  </p>
                  <h2 className="mt-3 max-w-lg text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                    A personality quiz that turns taste into a product moment.
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
                    Answer six quick questions and we will match you to your
                    NovaBrew coffee identity, plus the roast that belongs in
                    your next box.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <FeatureCard
                    emoji="🎯"
                    title="6 quick questions"
                    text="Fast enough to finish on your phone before your coffee cools down."
                  />
                  <FeatureCard
                    emoji="☕"
                    title="Coffee match included"
                    text="Every result comes with a roast recommendation and a short personality read."
                  />
                  <FeatureCard
                    emoji="📸"
                    title="Share-worthy result"
                    text="Designed to feel like a branded experience, not a generic survey."
                  />
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={handleStart}
                    className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#ff7b59,#ffb24d)] px-7 py-4 text-base font-bold text-white shadow-[0_16px_30px_rgba(242,131,86,0.35)] transition hover:-translate-y-0.5"
                  >
                    Start Quiz
                  </button>
                  <p className="text-sm leading-6 text-stone-500">
                    Personality types: Bold Explorer, Smooth Operator, Cozy
                    Classic, and Wild Card.
                  </p>
                </div>
              </div>
            )}

            {stage === "quiz" && (
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-500">
                      Question {currentQuestion + 1} of {totalQuestions}
                    </p>
                    <p className="mt-2 text-sm text-stone-500">
                      Pick the answer that feels most like you.
                    </p>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-600 shadow-sm">
                    {Math.round(progressPercent)}% complete
                  </div>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-orange-100">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#ff7a59,#ffb24d)] transition-[width] duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="mt-8 rounded-[1.75rem] bg-white/90 p-6 shadow-[0_18px_34px_rgba(201,122,84,0.12)]">
                  <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-[-0.04em] text-stone-900">
                    {questions[currentQuestion].prompt}
                  </h2>

                  <div className="mt-6 grid gap-4">
                    {questions[currentQuestion].options.map((option) => (
                      <button
                        key={`${questions[currentQuestion].prompt}-${option.text}`}
                        type="button"
                        onClick={() => handleAnswer(option.personality)}
                        className="group flex items-start gap-4 rounded-[1.5rem] border-2 border-transparent bg-[#fff8f3] px-5 py-4 text-left shadow-[0_10px_24px_rgba(222,157,121,0.1)] transition hover:-translate-y-0.5 hover:border-orange-200 hover:bg-white"
                      >
                        <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-white text-2xl shadow-sm transition group-hover:scale-105">
                          {option.emoji}
                        </span>
                        <span className="pt-1 text-base font-semibold leading-7 text-stone-700">
                          {option.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {stage === "result" && (
              <div className="relative z-10 flex h-full flex-col gap-6">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                  <span>🎉</span>
                  <span>Your result is ready</span>
                </div>

                <div className="rounded-[2rem] bg-[linear-gradient(135deg,#fff8f3,#ffffff)] p-6 shadow-[0_18px_34px_rgba(201,122,84,0.12)]">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-500">
                        Primary personality
                      </p>
                      <h2 className="mt-3 flex items-center gap-3 text-4xl font-black tracking-[-0.05em]">
                        <span className="text-5xl">{results.primary.emoji}</span>
                        <span>{results.primary.title}</span>
                      </h2>
                      <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-600">
                        {results.primary.description}
                      </p>
                    </div>

                    <div className="rounded-[1.5rem] bg-orange-50 px-5 py-4 text-sm font-semibold text-stone-600 shadow-sm">
                      {results.scoreText}
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                    <div className="rounded-[1.5rem] bg-stone-900 px-6 py-5 text-stone-50 shadow-[0_16px_32px_rgba(43,24,18,0.22)]">
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
                        Your coffee match
                      </p>
                      <h3 className="mt-3 text-2xl font-black">
                        {results.primary.coffee.join(" + ")}
                      </h3>
                      <p className="mt-3 text-base leading-7 text-stone-200">
                        {results.primary.coffeeDescription}
                      </p>
                    </div>

                    <div className="rounded-[1.5rem] bg-[#fff3ea] px-6 py-5">
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-500">
                        Secondary energy
                      </p>
                      <h3 className="mt-3 flex items-center gap-2 text-2xl font-black text-stone-900">
                        <span>{results.secondary.emoji}</span>
                        <span>{results.secondary.title}</span>
                      </h3>
                      <p className="mt-3 text-base leading-7 text-stone-600">
                        {results.secondary.aura}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={handleStart}
                      className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#ff7b59,#ffb24d)] px-7 py-4 text-base font-bold text-white shadow-[0_16px_30px_rgba(242,131,86,0.35)] transition hover:-translate-y-0.5"
                    >
                      Retake Quiz
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const shareText = `I got ${results.primary.title} on the NovaBrew Coffee Taste Profile Quiz and my coffee match is ${results.primary.coffee.join(
                          " + ",
                        )}.`;
                        navigator.clipboard.writeText(shareText).catch(() => null);
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-orange-200 bg-white px-7 py-4 text-base font-bold text-stone-700 transition hover:border-orange-300 hover:bg-orange-50"
                    >
                      Copy My Result
                    </button>
                  </div>
                </div>
              </div>
            )}
          </article>

          <aside className="flex flex-col gap-5">
            <div className="rounded-[2rem] bg-stone-900 p-6 text-stone-50 shadow-[0_24px_50px_rgba(42,24,18,0.22)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-200">
                Brand promise
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">
                Coffee that feels personal from the first click.
              </h2>
              <p className="mt-4 text-base leading-7 text-stone-200">
                This quiz is designed to turn taste discovery into a warm,
                memorable product moment for new NovaBrew subscribers.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {Object.values(personalities).map((profile) => (
                <div
                  key={profile.title}
                  className="rounded-[1.75rem] bg-white/85 p-5 shadow-[0_12px_28px_rgba(206,124,85,0.12)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff3ea] text-2xl">
                      {profile.emoji}
                    </span>
                    <div>
                      <h3 className="text-lg font-black">{profile.title}</h3>
                      <p className="text-sm text-stone-500">{profile.aura}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-stone-600">
                    {profile.coffee.join(" + ")}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

function FeatureCard({
  emoji,
  title,
  text,
}: {
  emoji: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[1.5rem] bg-white/85 p-5 shadow-[0_14px_28px_rgba(214,146,103,0.12)]">
      <div className="text-2xl">{emoji}</div>
      <h3 className="mt-3 text-lg font-black text-stone-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-600">{text}</p>
    </div>
  );
}
