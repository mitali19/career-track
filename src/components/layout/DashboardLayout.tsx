import Sidebar from "./Sidebar";
import { Outlet } from "react-router";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar></Sidebar>
      <main className="flex-1 min-w-0 p-6">
        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default DashboardLayout;
