import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartContainer } from "./container.chart";
import { ChartTooltip } from "./tooltip.chart";
import { revenueData } from "src/mockdata/chart.data";
import { CHART_COLORS } from "src/utilities/config";

export const RevenueChart = () => {
  return (
    <ChartContainer
      title="Revenue Overview"
      subtitle="Monthly revenue for this year"
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={revenueData}
          margin={{
            top: 10,
            right: 10,
            left: -20,
            bottom: 0,
          }}
        >
          {/* Gradient */}
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={CHART_COLORS.revenueGradientStart}
                stopOpacity={0.45}
              />

              <stop
                offset="100%"
                stopColor={CHART_COLORS.revenueGradientEnd}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            stroke={CHART_COLORS.grid}
            strokeDasharray="3 3"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tick={{
              fontSize: 12,
              fill: "#6B7280",
            }}
          />

          <YAxis
            tickFormatter={(value) => `$${value / 1000}k`}
            tickLine={false}
            axisLine={false}
            tick={{
              fontSize: 12,
              fill: "#6B7280",
            }}
          />

          <Tooltip
            cursor={{
              stroke: CHART_COLORS.primary,
              strokeDasharray: "4 4",
            }}
            content={ChartTooltip}
          />

          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke={CHART_COLORS.primary}
            strokeWidth={3}
            fill="url(#revenueGradient)"
            activeDot={{
              r: 7,
              strokeWidth: 3,
              fill: CHART_COLORS.primary,
              stroke: "#ffffff",
            }}
            isAnimationActive
            animationDuration={1800}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};
