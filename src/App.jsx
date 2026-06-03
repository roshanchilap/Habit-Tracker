import { useEffect, useState } from "react";
import HabitForm from "./components/HabitForm";
import HabitList from "./components/HabitList";
import HabitStats from "./components/HabitStats";

const App = () => {
  const [habitList, setHabitList] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    return savedHabits ? JSON.parse(savedHabits) : [];
  });

  const addHabit = (habitName) => {
    const habit = {
      id: crypto.randomUUID(),
      name: habitName,
      completed: false,
      completedDates: [],
    };
    setHabitList((prev) => [...prev, habit]);
  };

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habitList));
  }, [habitList]);

  const changeStatus = (id) => {
    const today = new Date().toISOString().split("T")[0];
    setHabitList((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;
        const alreadyCompleted = habit.completedDates.includes(today);

        return {
          ...habit,
          completed: !habit.completed,
          completedDates: alreadyCompleted
            ? habit.completedDates.filter((date) => date !== today)
            : [...habit.completedDates, today],
        };
      }),
    );
  };

  const deleteHabit = (id) => {
    setHabitList((prev) => prev.filter((habit) => habit.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-50 to-slate-200">
      <div className="mx-auto max-w-4xl px-4 py-5">
        <h1 className="mb-1 text-center text-3xl font-bold text-slate-800">
          Habit Tracker 🚀
        </h1>

        <p className="mb-6 text-center text-sm text-slate-500">
          Build consistency one day at a time
        </p>

        <div className="rounded-3xl bg-white p-8 shadow-xl space-y-8">
          <HabitForm addHabit={addHabit} />

          <HabitStats habitList={habitList} />

          <HabitList
            habitList={habitList}
            changeStatus={changeStatus}
            deleteHabit={deleteHabit}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
