import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

import { ChartContainer } from "./container.chart";
import { ChartTooltip } from "./tooltip.chart";
import { categoryData } from "src/mockdata/chart.data";
import { PIE_COLORS } from "src/utilities/config";

export const CategoryChart = () => {
  return (
    <ChartContainer title="Sales Distribution" subtitle="Category breakdown">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={categoryData}
            innerRadius={70}
            outerRadius={110}
            paddingAngle={4}
            dataKey="value"
            animationDuration={1800}
          >
            {categoryData.map((_, index) => (
              <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
            ))}
          </Pie>

          <Tooltip content={ChartTooltip} />
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};
