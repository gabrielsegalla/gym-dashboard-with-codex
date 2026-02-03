"use client";

import ExerciseCard from "../../components/ExerciseCard";
import { trainingPlan } from "../../data/trainingPlan";
import { getWorkoutTypeForDate, isWeekend, toDateKey } from "../../lib/schedule";
import {
  COMPLETIONS_KEY,
  getOrCreateScheduleAnchor,
  useLocalStorageState,
  type CompletionMap,
} from "../../lib/storage";

export default function TodayPage() {
  const [completions, setCompletions] = useLocalStorageState<CompletionMap>(
    COMPLETIONS_KEY,
    {}
  );
  const anchor = new Date(getOrCreateScheduleAnchor());
  const today = new Date();
  const dateKey = toDateKey(today);
  const type = getWorkoutTypeForDate(today, anchor);
  const isRest = type === "REST" || isWeekend(today);
  const completed = completions[dateKey];

  const plan =
    type === "REST"
      ? null
      : trainingPlan[type as keyof typeof trainingPlan];

  const markCompleted = () => {
    if (isRest) return;
    setCompletions((prev) => ({
      ...prev,
      [dateKey]: true,
    }));
  };

  return (
    <div className="space-y-6 fade-up">
      <div className="rounded-3xl border border-white/5 bg-[linear-gradient(120deg,_rgba(110,231,255,0.14),_rgba(255,255,255,0.02))] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
        <div className="text-xs uppercase tracking-[0.3em] text-white/40">
          Today
        </div>
        <div className="mt-3 text-3xl font-semibold text-white">
          {isRest ? "Rest Day" : `${type} Session`}
        </div>
        <div className="mt-2 text-sm text-white/60">
          {isRest
            ? "Weekend recovery. Mobility or light walk optional."
            : plan?.title}
        </div>
      </div>

      {!isRest && plan ? (
        <div className="space-y-4">
          {plan.exercises.map((exercise) => (
            <ExerciseCard key={exercise.name} exercise={exercise} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-white/5 bg-white/5 p-6 text-white/60">
          Enjoy a full rest day. Prioritize sleep and hydration.
        </div>
      )}

      {!isRest && (
        <button
          type="button"
          onClick={markCompleted}
          disabled={completed}
          className={`w-full rounded-2xl px-6 py-4 text-sm uppercase tracking-[0.3em] transition ${
            completed
              ? "cursor-not-allowed bg-emerald-400/20 text-emerald-200"
              : "bg-cyan-400/20 text-cyan-200 hover:bg-cyan-400/30"
          }`}
        >
          {completed ? "Workout Completed" : "Mark Workout as Completed"}
        </button>
      )}
    </div>
  );
}
