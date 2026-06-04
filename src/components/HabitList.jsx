import { Trash2, Pencil, CheckCircle2, Circle } from "lucide-react";
import { getCurrentStreak, getBestStreak } from "../utils/streakUtils";

const HabitList = ({ habitList, changeStatus, deleteHabit, startEditing }) => {
  const today = new Date().toISOString().split("T")[0];

  const completeCount = habitList.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;

  const total = habitList.length;

  const percentage =
    total === 0 ? 0 : Math.round((completeCount / total) * 100);

  return (
    <div className="mt-8">
      {/* Progress Header */}
      <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Today's Progress
            </h2>

            <p className="text-sm text-slate-500">
              {completeCount} of {total} habits completed
            </p>
          </div>

          <div className="text-right">
            <h3 className="text-3xl font-bold text-indigo-600">
              {percentage}%
            </h3>
          </div>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-indigo-500 transition-all duration-500"
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>
      </div>

      {/* Empty State */}
      {habitList.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white py-16 text-center">
          <div className="mb-4 text-5xl">🎯</div>

          <h3 className="text-xl font-semibold text-slate-700">
            No habits created
          </h3>

          <p className="mt-2 text-slate-500">
            Start by adding your first habit.
          </p>

          <p className="text-sm text-slate-400">
            Small actions repeated daily create big results.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {habitList.map((habit) => {
            const completedToday = habit.completedDates.includes(today);

            const currentStreak = getCurrentStreak(habit.completedDates);

            const bestStreak = getBestStreak(habit.completedDates);

            return (
              <div
                key={habit.id}
                onClick={() => changeStatus(habit.id)}
                className={`group cursor-pointer rounded-3xl border bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
                ${
                  completedToday
                    ? "border-green-200 bg-green-50/60"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                {/* Top Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-1 items-start gap-4">
                    {/* Status Icon */}
                    <div className="mt-0.5">
                      {completedToday ? (
                        <CheckCircle2 size={26} className="text-green-500" />
                      ) : (
                        <Circle size={26} className="text-slate-300" />
                      )}
                    </div>

                    {/* Habit Content */}
                    <div className="flex-1">
                      <h3
                        className={`text-lg font-semibold transition-colors
                        ${
                          completedToday
                            ? "text-slate-500 line-through"
                            : "text-slate-800"
                        }`}
                      >
                        {habit.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Completed {habit.completedDates.length} times
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div
                    className="flex gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => startEditing(habit.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => deleteHabit(habit.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Metrics */}
                <div className="mt-5 flex flex-wrap gap-3">
                  <div className="rounded-2xl bg-amber-50 px-4 py-2">
                    <div className="text-xs font-medium text-amber-600">
                      Current Streak
                    </div>

                    <div className="font-bold text-amber-700">
                      🔥 {currentStreak} days
                    </div>
                  </div>

                  <div className="rounded-2xl bg-indigo-50 px-4 py-2">
                    <div className="text-xs font-medium text-indigo-600">
                      Best Streak
                    </div>

                    <div className="font-bold text-indigo-700">
                      🏆 {bestStreak} days
                    </div>
                  </div>

                  {completedToday && (
                    <div className="rounded-2xl bg-green-100 px-4 py-2">
                      <div className="text-xs font-medium text-green-700">
                        ✓ Done Today
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HabitList;
