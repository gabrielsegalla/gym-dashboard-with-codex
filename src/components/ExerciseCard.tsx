"use client";

import { useEffect, useState } from "react";
import { resolveExerciseMedia } from "../lib/mediaResolver";
import type { Exercise } from "../data/trainingPlan";

type ExerciseCardProps = {
  exercise: Exercise;
};

export default function ExerciseCard({ exercise }: ExerciseCardProps) {
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    resolveExerciseMedia(exercise.mediaQuery ?? exercise.name).then((url) => {
      if (!active) return;
      setMediaUrl(url);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [exercise.mediaQuery, exercise.name]);

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-white/5 bg-white/5 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.35)] md:flex-row">
      <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-black/40 md:h-28 md:w-40">
        {loading ? (
          <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.3em] text-white/30">
            Loading
          </div>
        ) : mediaUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl}
            alt={exercise.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.3em] text-white/30">
            No media
          </div>
        )}
      </div>
      <div className="flex-1 space-y-3">
        <div>
          <div className="text-lg font-semibold text-white">{exercise.name}</div>
          <div className="text-xs uppercase tracking-[0.3em] text-white/40">
            {exercise.muscleGroup}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm text-white/70">
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              Sets
            </div>
            <div className="mt-1 text-base text-white">{exercise.sets}</div>
          </div>
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              Reps / Time
            </div>
            <div className="mt-1 text-base text-white">
              {exercise.repsOrTime}
            </div>
          </div>
          <div className="rounded-2xl bg-black/30 p-3">
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
              Rest
            </div>
            <div className="mt-1 text-base text-white">{exercise.rest}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
