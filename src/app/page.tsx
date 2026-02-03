"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import StatCard from "../components/StatCard";
import {
  COMPLETIONS_KEY,
  DEFAULT_SETTINGS,
  getOrCreateScheduleAnchor,
  SETTINGS_KEY,
  useLocalStorageState,
  type CompletionMap,
  type Settings,
} from "../lib/storage";
import { isWeekend, toDateKey } from "../lib/schedule";

const bodyData = {
  weight: 137,
  height: 198,
  bodyFat: 39,
};

function buildWeeklyAdherence(
  completions: CompletionMap,
  anchor: Date,
  weeks = 6
) {
  const data: { week: string; percent: number }[] = [];
  const today = new Date();
  const currentMonday = new Date(today);
  const day = currentMonday.getDay();
  const diffToMonday = (day + 6) % 7;
  currentMonday.setDate(currentMonday.getDate() - diffToMonday);

  for (let i = weeks - 1; i >= 0; i -= 1) {
    const start = new Date(currentMonday);
    start.setDate(start.getDate() - i * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    let total = 0;
    let completed = 0;
    const cursor = new Date(start);
    while (cursor <= end) {
      if (!isWeekend(cursor) && cursor >= anchor) {
        total += 1;
        const key = toDateKey(cursor);
        if (completions[key]) completed += 1;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    data.push({
      week: `W-${weeks - i}`,
      percent: total ? Math.round((completed / total) * 100) : 0,
    });
  }
  return data;
}

function computeMonthStats(
  completions: CompletionMap,
  anchor: Date
): { totalCompleted: number; totalDays: number } {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const cap = new Date();
  const end = cap < monthEnd ? cap : monthEnd;

  let totalDays = 0;
  let totalCompleted = 0;
  const cursor = new Date(monthStart);
  while (cursor <= end) {
    if (!isWeekend(cursor) && cursor >= anchor) {
      totalDays += 1;
      const key = toDateKey(cursor);
      if (completions[key]) totalCompleted += 1;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return { totalCompleted, totalDays };
}

function computeStreak(completions: CompletionMap, anchor: Date) {
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  while (isWeekend(cursor)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (cursor >= anchor) {
    if (isWeekend(cursor)) {
      cursor.setDate(cursor.getDate() - 1);
      continue;
    }
    const key = toDateKey(cursor);
    if (!completions[key]) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export default function Home() {
  const [settings] = useLocalStorageState<Settings>(
    SETTINGS_KEY,
    DEFAULT_SETTINGS
  );
  const [completions] = useLocalStorageState<CompletionMap>(
    COMPLETIONS_KEY,
    {}
  );
  const anchor = new Date(getOrCreateScheduleAnchor());
  const waterLiters = ((bodyData.weight * settings.waterMlPerKg) / 1000).toFixed(
    1
  );

  const { totalCompleted, totalDays } = computeMonthStats(
    completions,
    anchor
  );
  const streak = computeStreak(completions, anchor);
  const adherence = totalDays ? Math.round((totalCompleted / totalDays) * 100) : 0;
  const weeklyData = buildWeeklyAdherence(completions, anchor);

  return (
    <div className="space-y-8 fade-up">
      <div className="rounded-3xl border border-white/5 bg-[linear-gradient(120deg,_rgba(110,231,255,0.14),_rgba(255,255,255,0.02))] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/50">
              Dashboard
            </div>
            <h1 className="mt-3 text-3xl font-semibold text-white">
              Training Command Center
            </h1>
            <p className="mt-2 text-sm text-white/60">
              Current body fat:{" "}
              <span className="text-rose-300">{bodyData.bodyFat}%</span> (high
              visceral risk)
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 px-5 py-3 text-sm text-white/70">
            <div className="text-xs uppercase tracking-[0.2em] text-white/40">
              Visceral Fat Risk
            </div>
            <div className="mt-2 text-lg font-semibold text-rose-300">
              High
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="grid gap-6 md:grid-cols-2">
            <StatCard
              title="Current Weight"
              value={`${bodyData.weight} kg`}
              subtitle="Body fat 39% (high visceral)"
              accent="red"
            />
            <StatCard
              title="Height"
              value={`${bodyData.height} cm`}
              subtitle="198 cm"
              accent="cyan"
            />
            <StatCard
              title="Daily Water Target"
              value={`${waterLiters} L`}
              subtitle={`${settings.waterMlPerKg} ml/kg`}
              accent="cyan"
            />
            <StatCard
              title="Calorie Target"
              value={`${settings.calorieTarget} kcal`}
              subtitle="Editable in settings"
              accent="green"
            />
          </div>

          <div className="rounded-3xl border border-white/5 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-white/40">
                  Goals
                </div>
                <div className="text-2xl font-semibold text-white">
                  Target shift
                </div>
              </div>
              <div className="text-sm text-white/60">
                Focus: reduce body fat + visceral risk
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-white/5 bg-black/30 p-5">
                <div className="text-xs uppercase tracking-[0.25em] text-white/40">
                  Current
                </div>
                <div className="mt-3 text-2xl font-semibold text-white">
                  {bodyData.weight} kg
                </div>
                <div className="mt-2 text-sm text-white/60">39% body fat</div>
              </div>
              <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-5">
                <div className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">
                  Target
                </div>
                <div className="mt-3 text-2xl font-semibold text-emerald-200">
                  {settings.targetWeight} kg
                </div>
                <div className="mt-2 text-sm text-emerald-100/70">
                  Reduce body + visceral fat
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-2 text-sm text-white/60 sm:grid-cols-2">
              <div>Reduce body fat %</div>
              <div>Reduce visceral fat</div>
              <div>Improve conditioning</div>
              <div>Maintain strength</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
            <div className="text-xs uppercase tracking-[0.3em] text-white/40">
              Adherence
            </div>
            <div className="mt-2 text-2xl font-semibold text-white">
              {adherence}%
            </div>
            <div className="mt-1 text-sm text-white/60">
              This month: {totalCompleted}/{totalDays} sessions
            </div>
            <div className="mt-4 grid gap-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl bg-black/30 px-4 py-3">
                <span className="text-white/60">Current streak</span>
                <span className="text-white">{streak} days</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-black/30 px-4 py-3">
                <span className="text-white/60">Completed this month</span>
                <span className="text-white">{totalCompleted}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
            <div className="text-xs uppercase tracking-[0.3em] text-white/40">
              Trend (6 weeks)
            </div>
            <div className="mt-4 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weeklyData}>
                  <XAxis dataKey="week" stroke="rgba(255,255,255,0.3)" />
                  <YAxis
                    stroke="rgba(255,255,255,0.3)"
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "#0b0b0f",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="percent"
                    stroke="#6EE7FF"
                    strokeWidth={3}
                    dot={{ r: 4, stroke: "#6EE7FF", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
