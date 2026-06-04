import { StatCard } from "../components/StatCard";
import WeeklyCompletionChart from "../components/WeeklyCompletionChart";
import { useHabits } from "../context/HabitContext";
import { getBestStreak } from "../utils/streakUtils";

const Analytics = () => {
  const { habitList, overallBestStreak, overallCurrentStreak } = useHabits();

  const today = new Date().toISOString().split("T")[0];

  const mostConsistentHabit = habitList.reduce((best, habit) => {
    const streak = getBestStreak(habit.completedDates);
    if (!best || streak > best.streak) {
      return { name: habit.name, streak };
    }
    return best;
  }, null);

  const getLast7DaysData = () => {
    const data = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date();

      date.setDate(date.getDate() - i);

      const dateString = date.toISOString().split("T")[0];

      const completedCount = habitList.filter((habit) =>
        habit.completedDates.includes(dateString),
      ).length;

      data.push({
        day: date.toLocaleDateString("en-US", {
          weekday: "short",
        }),
        completed: completedCount,
      });
    }

    return data;
  };

  const chartData = getLast7DaysData();

  const completedToday = habitList.filter((habit) =>
    habit.completedDates.includes(today),
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Analytics</h1>

        <p className="mt-2 text-slate-500">
          Insights into your habits and consistency.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Habits" value={habitList.length} />

        <StatCard title="Completed Today" value={completedToday} />

        <StatCard title="Current Streak" value={`🔥 ${overallCurrentStreak}`} />

        <StatCard title="Best Streak" value={`🏆 ${overallBestStreak}`} />
      </div>
      {mostConsistentHabit && (
        <div className="rounded-3xl bg-linear-to-r from-gray-400 to-gray-500 p-6 text-white shadow-lg">
          <p className="text-sm opacity-80">Most Consistent Habit</p>

          <h2 className="mt-3 text-3xl font-bold">
            🔥 {mostConsistentHabit.name}
          </h2>

          <p className="mt-2 opacity-90">
            {mostConsistentHabit.streak} Day Best Streak
          </p>
        </div>
      )}
      <WeeklyCompletionChart data={chartData} />
    </div>
  );
};

export default Analytics;
