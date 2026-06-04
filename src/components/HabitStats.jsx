const HabitStats = ({ habitList }) => {
  const total = habitList.length;
  const today = new Date().toISOString().split("T")[0];

  const completed = habitList.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;

  const remaining = total - completed;

  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  let message = "Let's get started 🚀";

  if (total === 0) message = "Add your first habit 🚀";
  else if (percentage === 100) message = "Amazing! All habits complete 🎉";
  else if (percentage >= 75) message = "Great work 🔥";
  else if (percentage >= 50) message = "Keep going 💪";

  return (
    <>
      <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
        <p className="font-medium text-slate-700">{message}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Total Habits</p>
          <h3 className="text-2xl font-bold">{total}</h3>
        </div>

        <div className="rounded-xl bg-green-50 p-4">
          <p className="text-sm text-green-600">Completed</p>
          <h3 className="text-2xl font-bold">{completed}</h3>
        </div>

        <div className="rounded-xl bg-orange-50 p-4">
          <p className="text-sm text-orange-600">Remaining</p>
          <h3 className="text-2xl font-bold">{remaining}</h3>
        </div>

        <div className="rounded-xl bg-blue-50 p-4">
          <p className="text-sm text-blue-600">Success Rate</p>
          <h3 className="text-2xl font-bold">{percentage}%</h3>
        </div>
      </div>
    </>
  );
};

export default HabitStats;
