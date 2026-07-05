import type { IRoute } from "src/interfaces/route.interface";
import { DashboardLayout } from "src/layouts/dashboard.layout";
import Dashboard from "src/pages/dashboard/Dashboard";


export const privateRoutes: IRoute[] = [
    {
        path: "/",
        name: "",
        element: <DashboardLayout />,
        children: [
            {
                path: "",
                name: "",
                element: <Dashboard />,
            }
        ]
    }
]