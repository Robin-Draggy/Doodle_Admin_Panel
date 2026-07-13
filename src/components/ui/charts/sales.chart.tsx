import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Cell,
} from "recharts";

import { ChartContainer } from "./container.chart";
import { ChartTooltip } from "./tooltip.chart";
import { salesData } from "src/mockdata/chart.data";

const BAR_COLORS = ["#6366F1", "#06B6D4", "#10B981", "#F59E0B", "#EC4899"];

export const SalesChart = () => {
  return (
    <ChartContainer
      title="Sales by Category"
      subtitle="Products sold this month"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={salesData} barCategoryGap={22}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis dataKey="name" axisLine={false} tickLine={false} />

          <YAxis axisLine={false} tickLine={false} />

          <Tooltip content={ChartTooltip} />

          <Bar dataKey="sales" radius={[10, 10, 0, 0]} animationDuration={1700}>
            {salesData.map((_, index) => (
              <Cell key={index} fill={BAR_COLORS[index % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};
