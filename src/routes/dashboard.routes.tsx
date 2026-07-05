import { MdDashboard } from "react-icons/md";
import type { IRoute } from "src/interfaces/route.interface";
import Dashboard from "src/pages/dashboard/Dashboard";

export const dashboardRoutes: IRoute[] = [
  {
    path: "",
    element: <Dashboard />,
    meta: {
      title: "Dashboard",
      icon: MdDashboard,
      sidebar: true,
      order: 1,
    },
  },

];