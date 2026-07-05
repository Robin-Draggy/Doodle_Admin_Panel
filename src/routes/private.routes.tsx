import type { IRoute } from "src/interfaces/route.interface";
import { DashboardLayout } from "src/layouts/dashboard.layout";
import { dashboardRoutes } from "./dashboard.routes";

export const privateRoutes: IRoute[] = [
  {
    path: "/",
    element: <DashboardLayout />,
    meta: {
      title: "Dashboard Layout",
    },
    children: dashboardRoutes,
  },
];