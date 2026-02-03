type StatCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  accent?: "cyan" | "green" | "red" | "neutral";
};

const accentMap = {
  cyan: "text-cyan-300",
  green: "text-emerald-300",
  red: "text-rose-300",
  neutral: "text-white",
};

export default function StatCard({
  title,
  value,
  subtitle,
  accent = "neutral",
}: StatCardProps) {
  return (
    <div className="rounded-3xl border border-white/5 bg-[linear-gradient(160deg,_rgba(255,255,255,0.06),_rgba(255,255,255,0.02))] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <div className="text-xs uppercase tracking-[0.25em] text-white/40">
        {title}
      </div>
      <div className={`mt-3 text-3xl font-semibold ${accentMap[accent]}`}>
        {value}
      </div>
      {subtitle ? (
        <div className="mt-2 text-sm text-white/60">{subtitle}</div>
      ) : null}
    </div>
  );
}
