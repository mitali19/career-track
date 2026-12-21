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
            "flex items-center justify-center lg:justify-start gap-0 lg:gap-3 rounded-lg px-2 lg:px-4 py-3",
            isActive
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-100",
          )
        }
      >
        <Icon className="shrink-0" />
        <span className="hidden lg:inline">{item.label}</span>
      </NavLink>
    );
  });

  return (
    <div className="w-16 lg:w-64 shrink-0 min-h-screen bg-white border-r border-slate-200 p-4 flex flex-col">
      <div className="font-bold text-2xl text-blue-600 flex items-center gap-3 px-2 mb-6">
        <span>
          <FaBriefcase className="text-xl" />
        </span>
        <p className="hidden lg:block">CareerTrack</p>
      </div>
      <nav className="flex flex-col gap-2 ">{renderedLinks}</nav>
      <NavLink
        to="/settings"
        className={({ isActive }) =>
          cn(
            "flex items-center justify-center lg:justify-start gap-0 lg:gap-3 rounded-lg px-2 lg:px-4 py-3",
            isActive
              ? "bg-blue-50 text-blue-600"
              : "text-slate-600 hover:bg-slate-100",
          )
        }
      >
        <FaCog />
        <span className="hidden lg:inline">Settings</span>
      </NavLink>
    </div>
  );
};

export default Sidebar;
