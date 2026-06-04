import { useState } from "react";
import { useHabits } from "../context/HabitContext";
import HabitCalendar from "../components/HabitCalendar";
import { getCurrentStreak, getBestStreak } from "../utils/streakUtils";

const Calendar = () => {
  const { habitList } = useHabits();

  const [selectedHabitId, setSelectedHabitId] = useState(
    habitList[0]?.id || "",
  );

  const selectedHabit = habitList.find((habit) => habit.id === selectedHabitId);

  if (!habitList.length) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
        No habits found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-4 text-3xl font-bold text-slate-800">
          Habit History
        </h1>

        <label className="mb-2 block text-sm font-medium text-slate-600">
          Select Habit
        </label>

        <select
          value={selectedHabitId}
          onChange={(e) => setSelectedHabitId(e.target.value)}
          className="w-full max-w-md rounded-xl border border-slate-300 bg-white px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {habitList.map((habit) => (
            <option key={habit.id} value={habit.id}>
              {habit.name}
            </option>
          ))}
        </select>
      </div>

      {selectedHabit && (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-orange-50 p-4">
              <p className="text-sm text-orange-600">Current Streak</p>
              <h3 className="text-2xl font-bold">
                {getCurrentStreak(selectedHabit.completedDates)}
              </h3>
            </div>

            <div className="rounded-2xl bg-yellow-50 p-4">
              <p className="text-sm text-yellow-600">Best Streak</p>
              <h3 className="text-2xl font-bold">
                {getBestStreak(selectedHabit.completedDates)}
              </h3>
            </div>

            <div className="rounded-2xl bg-green-50 p-4">
              <p className="text-sm text-green-600">Total Completions</p>
              <h3 className="text-2xl font-bold">
                {selectedHabit.completedDates.length}
              </h3>
            </div>
          </div>

          <HabitCalendar habit={selectedHabit} />
        </>
      )}
    </div>
  );
};

export default Calendar;
