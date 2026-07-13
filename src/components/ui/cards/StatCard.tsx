import type { FC } from "react";
import type { IconType } from "react-icons";

import {
  FiArrowDownRight,
  FiArrowUpRight,
} from "react-icons/fi";

import { DashboardCard } from "./DashboardCard";
import { Sparkline } from "./SparkLine";

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  description: string;
  icon: IconType;
  color: string;
  data: number[];
}

export const StatCard: FC<StatCardProps> = ({
  title,
  value,
  change,
  description,
  icon: Icon,
  color,
  data,
}) => {
  const positive = change >= 0;

  return (
    <DashboardCard className="h-full p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-dark dark:text-white">
            {value}
          </h3>
        </div>

        <div
          className="flex h-12 w-12 items-center justify-center rounded-xl"
          style={{
            backgroundColor: `${color}20`,
          }}
        >
          <Icon
            size={24}
            color={color}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2">
        <div
          className={`
            flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold
            ${
              positive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }
          `}
        >
          {positive ? (
            <FiArrowUpRight size={14} />
          ) : (
            <FiArrowDownRight size={14} />
          )}

          {Math.abs(change)}%
        </div>

        <span className="text-sm text-gray-500">
          {description}
        </span>
      </div>

      <Sparkline
        color={color}
        data={data}
      />
    </DashboardCard>
  );
};