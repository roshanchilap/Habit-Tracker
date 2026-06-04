import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";
import HabitStats from "../components/HabitStats";
import { useHabits } from "../context/HabitContext";

const Dashboard = () => {
  const {
    addHabit,
    habitList,
    changeStatus,
    deleteHabit,
    editingHabit,
    startEditing,
    updateHabit,
    setEditingHabit,
  } = useHabits();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>

        <p className="mt-2 text-slate-500">
          Track your habits and build consistency.
        </p>
      </div>

      <HabitStats habitList={habitList} />

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <HabitForm
          addHabit={addHabit}
          editingHabit={editingHabit}
          updateHabit={updateHabit}
          setEditingHabit={setEditingHabit}
        />
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <HabitList
          changeStatus={changeStatus}
          deleteHabit={deleteHabit}
          habitList={habitList}
          editingHabit={editingHabit}
          startEditing={startEditing}
        />
      </div>
    </div>
  );
};

export default Dashboard;
