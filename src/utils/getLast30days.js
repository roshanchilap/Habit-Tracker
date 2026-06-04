export const getLast30Days = () => {
  const days = [];

  for (let i = 29; i >= 0; i--) {
    const date = new Date();

    date.setDate(date.getDate() - i);

    days.push(date.toISOString().split("T")[0]);
  }

  return days;
};
