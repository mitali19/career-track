import { FaThLarge, FaBriefcase, FaColumns, FaCog } from "react-icons/fa";
import cn from "../../utils/cn";
import { NavLink } from "react-router";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: FaThLarge },
  { label: "My Applications", path: "/my-applications", icon: FaBriefcase },
  { label: "Application Board", path: "/application-board", icon: FaColumns },
];

const Sidebar = () => {
  const renderedLinks = navItems.map((item) => {
    const Icon = item.icon;
    return (
      <NavLink
        to={item.path}
        key={item.path}
        className={({ isActive }) =>
          cn(
            "flex items-center gap-3 rounded-lg px-4 py-3",
            isActive
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-100",
          )
        }
      >
        <Icon />
        {item.label}
      </NavLink>
    );
  });

  return (
    <div className="w-64 min-h-screen bg-white border-r border-slate-200 p-4 flex flex-col">
      <div className="font-bold text-2xl text-blue-600 flex items-center gap-3 px-2 mb-6">
        <span>
          <FaBriefcase className="text-xl" />
        </span>
        <p>CareerTrack</p>
      </div>
      <nav className="flex flex-col gap-2 ">{renderedLinks}</nav>
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          cn(
            "flex items-center gap-3 rounded-lg px-4 py-3 mt-auto",
            isActive
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-100",
          )
        }
      >
        <FaCog />
        Settings
      </NavLink>
    </div>
  );
};

export default Sidebar;
