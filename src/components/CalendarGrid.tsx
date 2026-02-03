"use client";

import { useMemo, useState } from "react";
import {
  getMonthDays,
  getWorkoutTypeForDate,
  isWeekend,
  toDateKey,
  type WorkoutLabel,
} from "../lib/schedule";
import {
  COMPLETIONS_KEY,
  getOrCreateScheduleAnchor,
  useLocalStorageState,
  type CompletionMap,
} from "../lib/storage";

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const labelColor: Record<WorkoutLabel, string> = {
  A: "bg-emerald-400/15 text-emerald-200",
  B: "bg-cyan-400/15 text-cyan-200",
  C: "bg-amber-400/15 text-amber-200",
  CARDIO: "bg-sky-400/15 text-sky-200",
  REST: "bg-white/5 text-white/50",
};

export default function CalendarGrid() {
  const anchor = getOrCreateScheduleAnchor();
  const startDate = useMemo(() => new Date(anchor), [anchor]);
  const [completions, setCompletions] = useLocalStorageState<CompletionMap>(
    COMPLETIONS_KEY,
    {}
  );
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const monthDays = getMonthDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );

  const firstDay = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  );
  const startOffset = (firstDay.getDay() + 6) % 7;

  const goPrev = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );
  };

  const goNext = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );
  };

  const toggleCompletion = (dateKey: string) => {
    setCompletions((prev) => ({
      ...prev,
      [dateKey]: !prev[dateKey],
    }));
  };

  return (
    <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/40">
            Workout Calendar
          </div>
          <div className="text-2xl font-semibold text-white">
            {currentMonth.toLocaleString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:bg-white/5"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={goNext}
            className="rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 transition hover:bg-white/5"
          >
            Next
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-7 gap-2 text-xs uppercase tracking-[0.2em] text-white/50">
        {dayLabels.map((label) => (
          <div key={label} className="text-center">
            {label}
          </div>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-7 gap-2">
        {Array.from({ length: startOffset }).map((_, index) => (
          <div
            key={`spacer-${index}`}
            className="h-24 rounded-2xl border border-dashed border-white/5"
          />
        ))}

        {monthDays.map((day) => {
          const dateKey = toDateKey(day);
          const type = getWorkoutTypeForDate(day, startDate);
          const completed = completions[dateKey];
          const weekend = isWeekend(day);

          return (
            <button
              type="button"
              key={dateKey}
              onClick={() => {
                if (weekend) return;
                toggleCompletion(dateKey);
              }}
              className={`group flex h-24 flex-col items-start justify-between rounded-2xl border border-white/5 bg-black/30 p-3 text-left transition hover:bg-white/5 ${
                weekend ? "cursor-default opacity-50" : ""
              }`}
            >
              <div className="text-sm font-semibold text-white">
                {day.getDate()}
              </div>
              <div
                className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] ${
                  labelColor[type]
                }`}
              >
                {type === "REST" ? "Rest" : type}
              </div>
              {completed && (
                <div className="text-xs text-emerald-300">Completed</div>
              )}
              {!completed && !weekend && (
                <div className="text-xs text-white/40 opacity-0 transition group-hover:opacity-100">
                  Tap to mark
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
