import { Trash2 } from "lucide-react";
import { getCurrentStreak, getBestStreak } from "../utils/streakUtils";

const HabitList = ({ habitList, changeStatus, deleteHabit }) => {
  const today = new Date().toISOString().split("T")[0];
  const completeCount = habitList.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;
  const total = habitList.length;
  const percentage =
    total === 0 ? 0 : Math.round((completeCount / total) * 100);

  return (
    <div className="mt-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-6">
        <h2 className="text-xl font-semibold text-slate-800">
          Your Habits
          <span className="ml-2 text-sm font-normal text-slate-500">
            ({total})
          </span>
        </h2>

        <div className="min-w-44">
          <div className="mb-1 flex justify-between text-sm text-slate-600">
            <span>Progress</span>
            <span>
              {completeCount}/{total}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-500"
              style={{
                width: `${percentage}%`,
              }}
            />
          </div>

          <div className="mt-1 text-right text-xs text-slate-500">
            {percentage}% Complete
          </div>
        </div>
      </div>

      {/* Empty State */}
      {habitList.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 py-12 text-center">
          <p className="text-lg font-medium text-slate-500">No habits yet 🚀</p>

          <p className="mt-2 text-sm text-slate-400">
            Add your first habit above to get started.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {habitList.map((habit) => {
            const completedToday = habit.completedDates.includes(today);
            const currentStreak = getCurrentStreak(habit.completedDates);
            const bestStreak = getBestStreak(habit.completedDates);
            return (
              <div key={habit.id} className="flex items-center gap-3">
                {/* Habit Card */}
                <li
                  onClick={() => changeStatus(habit.id)}
                  className={`flex flex-1 cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 transition-all duration-200
                  ${
                    completedToday
                      ? "border-green-200 bg-green-50"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={completedToday}
                    readOnly
                    className="h-5 w-5 shrink-0 accent-green-600 pointer-events-none"
                  />

                  <div className="flex-1">
                    <p
                      className={`font-medium transition-colors
      ${completedToday ? "text-gray-400 line-through" : "text-slate-700"}`}
                    >
                      {habit.name}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      <span className="rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
                        🔥 {currentStreak} day streak
                      </span>

                      <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-700">
                        🏆 Best: {bestStreak}
                      </span>
                    </div>
                  </div>
                  {completedToday && (
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium tracking-wide text-green-700">
                      Completed
                    </span>
                  )}
                </li>

                {/* Delete Button */}
                <button
                  onClick={() => {
                    deleteHabit(habit.id);
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-100 bg-white text-red-500 transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:scale-105"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default HabitList;
