import { useState, useContext, useEffect } from "react";
import { useHabits } from "../context/HabitContext";

const HabitForm = ({ addHabit }) => {
  const [habitName, setHabitName] = useState("");

  const { editingHabit, updateHabit, setEditingHabit } = useHabits();

  useEffect(() => {
    if (editingHabit) {
      setHabitName(editingHabit.name);
    }
  }, [editingHabit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!habitName.trim()) return;
    if (editingHabit) {
      updateHabit(editingHabit.id, habitName);
    } else {
      addHabit(habitName);
    }
    setHabitName("");
  };

  const cancelEditing = () => {
    setEditingHabit(null);
    setHabitName("");
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Add New Habit
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-3">
        <input
          type="text"
          placeholder="e.g. Read 10 pages"
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
          className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        {!editingHabit ? (
          <button
            type="submit"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
          >
            Add
          </button>
        ) : (
          <>
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
            >
              Save
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
              onClick={() => {
                cancelEditing();
              }}
            >
              Cancel
            </button>
          </>
        )}
      </form>
    </div>
  );
};

export default HabitForm;
