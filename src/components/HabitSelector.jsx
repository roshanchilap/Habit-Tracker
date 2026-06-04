import { useState } from "react";
import { useHabits } from "../context/HabitContext";

const HabitSelector = () => {
  const { habitList } = useHabits();

  const [selectedHabit, setSelectedHabit] = useState(null);

  return (
    <div>
      <h2 className="mb-4 text-2xl font-bold text-slate-800">Select a Habit</h2>

      <div className="grid gap-3 md:grid-cols-2">
        {habitList.map((habit) => (
          <button
            key={habit.id}
            onClick={() => setSelectedHabit(habit)}
            className={`rounded-2xl border p-4 text-left transition-all
              ${
                selectedHabit?.id === habit.id
                  ? "border-indigo-500 bg-indigo-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
              }`}
          >
            <p className="font-semibold text-slate-800">{habit.name}</p>
            <p className="mt-1 text-sm text-slate-500">
              {habit.completedDates.length} completions
            </p>
          </button>
        ))}
      </div>

      {selectedHabit && (
        <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800">
            Selected Habit
          </h3>

          <p className="mt-2 text-slate-600">{selectedHabit.name}</p>
        </div>
      )}
    </div>
  );
};

export default HabitSelector;
