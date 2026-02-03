export type WorkoutLabel = "A" | "B" | "C" | "CARDIO" | "REST";

export const WORKOUT_CYCLE: WorkoutLabel[] = ["A", "B", "C", "CARDIO"];

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function getWorkoutTypeForDate(date: Date, startDate: Date): WorkoutLabel {
  if (isWeekend(date)) return "REST";

  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);

  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  if (target < start) return "REST";

  let weekdayCount = 0;
  const cursor = new Date(start);
  while (cursor <= target) {
    if (!isWeekend(cursor)) {
      weekdayCount += 1;
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  const index = (weekdayCount - 1) % WORKOUT_CYCLE.length;
  return WORKOUT_CYCLE[index] ?? "A";
}

export type ScheduleDay = {
  date: Date;
  dateKey: string;
  type: WorkoutLabel;
};

export function generateWorkoutSchedule(startDate: Date, monthsAhead = 1): ScheduleDay[] {
  const schedule: ScheduleDay[] = [];
  const startMonth = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
  const endMonth = new Date(
    startMonth.getFullYear(),
    startMonth.getMonth() + monthsAhead + 1,
    0
  );

  const cursor = new Date(startMonth);
  while (cursor <= endMonth) {
    const type = getWorkoutTypeForDate(cursor, startDate);
    schedule.push({
      date: new Date(cursor),
      dateKey: toDateKey(cursor),
      type,
    });
    cursor.setDate(cursor.getDate() + 1);
  }

  return schedule;
}

export function getMonthDays(year: number, monthIndex: number): Date[] {
  const start = new Date(year, monthIndex, 1);
  const end = new Date(year, monthIndex + 1, 0);
  const days: Date[] = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}
