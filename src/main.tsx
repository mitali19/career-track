import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import DashboardLayout from "./components/layout/DashboardLayout.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import MyApplications from "./pages/MyApplications.tsx";
import ApplicationBoard from "./pages/ApplicationBoard.tsx";
import Settings from "./pages/Settings.tsx";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      { path: "dashboard", element: <Dashboard /> },
      { path: "my-applications", element: <MyApplications /> },
      { path: "application-board", element: <ApplicationBoard /> },
      {
        path: "settings",
        element: <Settings />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
