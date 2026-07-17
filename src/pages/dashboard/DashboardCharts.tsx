import { CategoryChart } from "src/components/ui/charts/category.chart";
import { RevenueChart } from "src/components/ui/charts/revenue.chart";


export function DashboardCharts() {
  return (
    <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      <div className="xl:col-span-8">
        <RevenueChart />
      </div>

      <div className="xl:col-span-4">
        <CategoryChart />
      </div>
    </section>
  );
}