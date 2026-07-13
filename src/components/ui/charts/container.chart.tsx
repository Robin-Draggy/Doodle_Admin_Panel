import type { FC, ReactNode } from "react";

import { DashboardCard } from "../cards/DashboardCard";
import { ChartHeader } from "./header.chart";

interface ChartContainerProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  legend?: ReactNode;
  children: ReactNode;
}

export const ChartContainer: FC<ChartContainerProps> = ({
  title,
  subtitle,
  action,
  legend,
  children,
}) => {
  return (
    <DashboardCard className="h-full">
      <ChartHeader
        title={title}
        subtitle={subtitle}
        action={action}
      />

      <div className="h-80 w-full">
        {children}
      </div>

      {legend}
    </DashboardCard>
  );
};