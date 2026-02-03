import CalendarGrid from "../../components/CalendarGrid";

export default function CalendarPage() {
  return (
    <div className="space-y-6 fade-up">
      <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-white/40">
          Calendar
        </div>
        <div className="mt-2 text-2xl font-semibold text-white">
          Monthly workout schedule
        </div>
        <div className="mt-2 text-sm text-white/60">
          Monday to Friday only. Tap a day to toggle completion.
        </div>
      </div>
      <CalendarGrid />
    </div>
  );
}
