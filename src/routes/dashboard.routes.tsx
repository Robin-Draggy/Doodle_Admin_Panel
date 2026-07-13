import { MdDashboard, MdInventory2 } from "react-icons/md";
import type { IRoute } from "src/interfaces/route.interface";
import Dashboard from "src/pages/dashboard/Dashboard";
import { Products } from "src/pages/products";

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
  {
    path: "products",
    element: <Products />,
    meta: {
      title: "Products",
      icon: MdInventory2,
      sidebar: true,
      order: 2,
    },
  },
];