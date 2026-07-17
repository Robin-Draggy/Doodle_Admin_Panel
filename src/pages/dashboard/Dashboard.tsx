import { DashboardStats } from "./DashboardStats";
import { DashboardCharts } from "./DashboardCharts";
import { DashboardSales } from "./DashboardSales";
import { DashboardRecentOrders } from "./DashboardRecentOrders";

export default function Dashboard() {
  return (
    <div className="space-y-6 p-6 w-full">
      <DashboardStats />

      <DashboardCharts />

      <DashboardSales />

      <DashboardRecentOrders />
    </div>
  );
}