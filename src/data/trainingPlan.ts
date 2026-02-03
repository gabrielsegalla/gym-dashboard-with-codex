export type WorkoutType = "A" | "B" | "C" | "CARDIO";

export type Exercise = {
  name: string;
  sets: string;
  repsOrTime: string;
  rest: string;
  muscleGroup: string;
  mediaQuery?: string;
};

export type TrainingDay = {
  type: WorkoutType;
  title: string;
  focus: string;
  exercises: Exercise[];
};

export const trainingPlan: Record<WorkoutType, TrainingDay> = {
  A: {
    type: "A",
    title: "Chest / Shoulders / Triceps",
    focus: "Push strength + hypertrophy",
    exercises: [
      {
        name: "Machine bench press",
        sets: "4",
        repsOrTime: "8-12 reps",
        rest: "90 sec",
        muscleGroup: "Chest",
        mediaQuery: "machine bench press",
      },
      {
        name: "Incline dumbbell press",
        sets: "4",
        repsOrTime: "8-12 reps",
        rest: "90 sec",
        muscleGroup: "Upper chest",
        mediaQuery: "incline dumbbell press",
      },
      {
        name: "Machine chest fly",
        sets: "3",
        repsOrTime: "12-15 reps",
        rest: "75 sec",
        muscleGroup: "Chest",
        mediaQuery: "chest fly machine",
      },
      {
        name: "Seated dumbbell shoulder press",
        sets: "4",
        repsOrTime: "8-10 reps",
        rest: "90 sec",
        muscleGroup: "Shoulders",
        mediaQuery: "seated dumbbell shoulder press",
      },
      {
        name: "Lateral raises",
        sets: "3",
        repsOrTime: "12-15 reps",
        rest: "60 sec",
        muscleGroup: "Shoulders",
        mediaQuery: "lateral raise",
      },
      {
        name: "Cable triceps pushdown",
        sets: "3",
        repsOrTime: "10-12 reps",
        rest: "60 sec",
        muscleGroup: "Triceps",
        mediaQuery: "cable triceps pushdown",
      },
      {
        name: "Assisted dips",
        sets: "3",
        repsOrTime: "8-12 reps",
        rest: "75 sec",
        muscleGroup: "Triceps",
        mediaQuery: "assisted dips",
      },
    ],
  },
  B: {
    type: "B",
    title: "Back / Biceps",
    focus: "Pull strength + posture",
    exercises: [
      {
        name: "Lat pulldown",
        sets: "4",
        repsOrTime: "8-12 reps",
        rest: "90 sec",
        muscleGroup: "Back",
        mediaQuery: "lat pulldown",
      },
      {
        name: "Machine row",
        sets: "4",
        repsOrTime: "8-12 reps",
        rest: "90 sec",
        muscleGroup: "Mid-back",
        mediaQuery: "machine row",
      },
      {
        name: "Seated cable row",
        sets: "3",
        repsOrTime: "10-12 reps",
        rest: "75 sec",
        muscleGroup: "Mid-back",
        mediaQuery: "seated cable row",
      },
      {
        name: "Single arm pulldown",
        sets: "3",
        repsOrTime: "10-12 reps",
        rest: "75 sec",
        muscleGroup: "Lats",
        mediaQuery: "single arm lat pulldown",
      },
      {
        name: "Barbell curl",
        sets: "3",
        repsOrTime: "8-10 reps",
        rest: "60 sec",
        muscleGroup: "Biceps",
        mediaQuery: "barbell curl",
      },
      {
        name: "Alternating dumbbell curl",
        sets: "3",
        repsOrTime: "10-12 reps",
        rest: "60 sec",
        muscleGroup: "Biceps",
        mediaQuery: "alternating dumbbell curl",
      },
      {
        name: "Hammer curl",
        sets: "3",
        repsOrTime: "10-12 reps",
        rest: "60 sec",
        muscleGroup: "Brachialis",
        mediaQuery: "hammer curl",
      },
    ],
  },
  C: {
    type: "C",
    title: "Legs / Abs",
    focus: "Lower body strength + core",
    exercises: [
      {
        name: "Leg press",
        sets: "4",
        repsOrTime: "10-12 reps",
        rest: "90 sec",
        muscleGroup: "Quads / Glutes",
        mediaQuery: "leg press",
      },
      {
        name: "Leg extension",
        sets: "3",
        repsOrTime: "12-15 reps",
        rest: "75 sec",
        muscleGroup: "Quads",
        mediaQuery: "leg extension",
      },
      {
        name: "Leg curl",
        sets: "3",
        repsOrTime: "12-15 reps",
        rest: "75 sec",
        muscleGroup: "Hamstrings",
        mediaQuery: "leg curl",
      },
      {
        name: "Static lunges",
        sets: "3",
        repsOrTime: "10 reps/leg",
        rest: "75 sec",
        muscleGroup: "Glutes / Quads",
        mediaQuery: "static lunge",
      },
      {
        name: "Calf raises on leg press",
        sets: "3",
        repsOrTime: "12-15 reps",
        rest: "60 sec",
        muscleGroup: "Calves",
        mediaQuery: "calf raise leg press",
      },
      {
        name: "Plank",
        sets: "3",
        repsOrTime: "45-60 sec",
        rest: "60 sec",
        muscleGroup: "Core",
        mediaQuery: "plank",
      },
      {
        name: "Machine crunch",
        sets: "3",
        repsOrTime: "12-15 reps",
        rest: "60 sec",
        muscleGroup: "Abs",
        mediaQuery: "machine crunch",
      },
      {
        name: "Leg raises",
        sets: "3",
        repsOrTime: "10-12 reps",
        rest: "60 sec",
        muscleGroup: "Lower abs",
        mediaQuery: "leg raise",
      },
    ],
  },
  CARDIO: {
    type: "CARDIO",
    title: "Cardio",
    focus: "30-45 min moderate intensity",
    exercises: [
      {
        name: "Incline walking or cycling",
        sets: "1",
        repsOrTime: "30-45 min",
        rest: "As needed",
        muscleGroup: "Cardiorespiratory",
        mediaQuery: "treadmill incline walk",
      },
    ],
  },
};
