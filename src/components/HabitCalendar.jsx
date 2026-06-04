import { getLast30Days } from "../utils/getLast30days";

const HabitCalendar = ({ habit }) => {
  const days = getLast30Days();

  const completedCount = days.filter((day) =>
    habit.completedDates.includes(day),
  ).length;

  const percentage = Math.round((completedCount / days.length) * 100);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-slate-800">
          Last 30 Days Activity
        </h3>

        <p className="text-sm text-slate-500">
          {completedCount}/{days.length} completed ({percentage}%)
        </p>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const completed = habit.completedDates.includes(day);

          return (
            <div
              key={day}
              title={`${day} ${completed ? "✅ Completed" : "❌ Missed"}`}
              className={`h-8 w-8 rounded-lg transition-all hover:scale-110
                ${completed ? "bg-green-500 shadow-sm" : "bg-slate-200"}`}
            />
          );
        })}
      </div>

      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-green-500" />
          <span className="text-slate-600">Completed</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-slate-200" />
          <span className="text-slate-600">Missed</span>
        </div>
      </div>
    </div>
  );
};

export default HabitCalendar;
