import ExerciseCard from "../../components/ExerciseCard";
import { trainingPlan } from "../../data/trainingPlan";

export default function PlanPage() {
  return (
    <div className="space-y-8 fade-up">
      <div className="rounded-3xl border border-white/5 bg-white/5 p-6">
        <div className="text-xs uppercase tracking-[0.3em] text-white/40">
          Training Plan
        </div>
        <div className="mt-2 text-2xl font-semibold text-white">
          ABC + Cardio split
        </div>
        <div className="mt-2 text-sm text-white/60">
          Focus on controlled reps, consistent rest, and progressive overload.
        </div>
      </div>

      {Object.values(trainingPlan).map((day) => (
        <section key={day.type} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-white/40">
                Session {day.type}
              </div>
              <div className="mt-2 text-2xl font-semibold text-white">
                {day.title}
              </div>
            </div>
            <div className="text-sm text-white/60">{day.focus}</div>
          </div>

          <div className="space-y-4">
            {day.exercises.map((exercise) => (
              <ExerciseCard key={exercise.name} exercise={exercise} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
