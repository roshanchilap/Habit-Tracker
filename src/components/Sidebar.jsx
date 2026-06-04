import { NavLink, Link } from "react-router-dom";
import { LayoutDashboard, CalendarDays, BarChart3, Flame } from "lucide-react";
import { useHabits } from "../context/HabitContext";

const Sidebar = () => {
  const { overallBestStreak } = useHabits();

  console.log("best", overallBestStreak);
  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-2xl px-4 py-3 font-medium transition-all duration-300
     ${
       isActive
         ? "bg-indigo-500 text-white shadow-lg"
         : "text-slate-400 hover:bg-slate-800 hover:text-white"
     }`;

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-72 flex-col bg-slate-900">
      {/* Logo */}
      <div className="border-b border-slate-800 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500 text-2xl">
            <Link to="/">🚀</Link>
          </div>

          <div>
            <Link to="/">
              <h1 className="text-xl font-bold text-white">HabitFlow</h1>
            </Link>
            <p className="text-sm text-slate-400">Build consistency daily</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        <NavLink to="/" end className={navLinkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/calendar" className={navLinkClass}>
          <CalendarDays size={18} />
          Calendar
        </NavLink>

        <NavLink to="/analytics" className={navLinkClass}>
          <BarChart3 size={18} />
          Analytics
        </NavLink>
      </nav>

      {/* Streak Widget */}
      <div className="p-4">
        <div className="rounded-3xl bg-linear-to-r bg-slate-800 border border-slate-700 p-5 text-white shadow-xl">
          <div className="flex items-center gap-2">
            <Flame size={18} />
            <span className="text-sm opacity-90">Best Streak</span>
          </div>

          <h2 className="mt-3 text-4xl font-bold">{overallBestStreak}</h2>

          <p className="mt-1 text-sm opacity-90">Keep the momentum going 🔥</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
