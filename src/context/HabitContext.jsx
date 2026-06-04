import { createContext, useContext, useEffect, useState } from "react";
import { getCurrentStreak, getBestStreak } from "../utils/streakUtils";

const HabitContext = createContext();

export const HabitProvider = ({ children }) => {
  const [habitList, setHabitList] = useState(() => {
    const savedHabits = localStorage.getItem("habits");
    return savedHabits ? JSON.parse(savedHabits) : [];
  });

  const [editingHabit, setEditingHabit] = useState(null);

  const overallBestStreak = Math.max(
    0,
    ...habitList.map((habit) => getBestStreak(habit.completedDates)),
  );

  const overallCurrentStreak = Math.max(
    0,
    ...habitList.map((habit) => getCurrentStreak(habit.completedDates)),
  );

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habitList));
  }, [habitList]);

  const addHabit = (habitName) => {
    const habit = {
      id: crypto.randomUUID(),
      name: habitName,
      completedDates: [],
    };

    setHabitList((prev) => [...prev, habit]);
  };

  const changeStatus = (id) => {
    const today = new Date().toISOString().split("T")[0];

    setHabitList((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;

        const alreadyCompleted = habit.completedDates.includes(today);

        return {
          ...habit,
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
  const startEditing = (id) => {
    const habit = habitList.find((habit) => habit.id === id);

    setEditingHabit(habit);
  };

  const updateHabit = (id, name) => {
    setHabitList((prev) =>
      prev.map((habit) => (habit.id === id ? { ...habit, name } : habit)),
    );
    setEditingHabit(null);
  };

  return (
    <HabitContext.Provider
      value={{
        habitList,
        addHabit,
        changeStatus,
        deleteHabit,
        editingHabit,
        setEditingHabit,
        overallBestStreak,
        overallCurrentStreak,
        startEditing,
        updateHabit,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useHabits = () => {
  return useContext(HabitContext);
};
