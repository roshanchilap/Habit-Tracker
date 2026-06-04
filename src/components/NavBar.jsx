import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex gap-4 mb-6">
      <NavLink to="/">Dashboard</NavLink>

      <NavLink to="/calendar">Calendar</NavLink>

      <NavLink to="/analytics">Analytics</NavLink>
    </nav>
  );
};

export default Navbar;
