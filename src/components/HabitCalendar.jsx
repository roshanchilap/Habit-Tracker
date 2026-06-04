import { getLast30Days } from "../utils/getLast30days";

const HabitCalendar = ({ habit }) => {
  const days = getLast30Days();

  return (
    <div>
      <div>
        {days.map((day) => {
          const completed = habit.completedDates.includes(day);
          return (
            <div
              key={day}
              className={`h-6 w-6 rounded
                ${completed ? "bg-green-500" : "bg-slate-200"}`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default HabitCalendar;
