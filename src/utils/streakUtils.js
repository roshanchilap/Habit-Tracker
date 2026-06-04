export const getCurrentStreak = (completedDates) => {
  if (!completedDates.length) return 0;

  const dates = [...completedDates].sort();
  let streak = 0;
  let currentDate = new Date();

  while (true) {
    const dateString = currentDate.toISOString().split("T")[0];
    if (dates.includes(dateString)) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
};

export const getBestStreak = (completedDates) => {
  if (!completedDates.length) return 0;

  const dates = [...completedDates].sort();

  let best = 1;
  let current = 1;

  for (let i = 1; i < dates.length; i++) {
    const previous = new Date(dates[i - 1]);
    const currentDate = new Date(dates[i]);
    const difference = (currentDate - previous) / (1000 * 60 * 60 * 24);
    if (difference === 1) {
      current++;
      best = Math.max(best, current);
    } else {
      current = 1;
    }
  }
  return best;
};
