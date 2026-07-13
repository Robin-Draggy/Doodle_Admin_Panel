import type { FC, ReactNode } from "react";

interface ChartHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export const ChartHeader: FC<ChartHeaderProps> = ({
  title,
  subtitle,
  action,
}) => {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h2 className="text-lg font-semibold text-dark dark:text-white">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {subtitle}
          </p>
        )}
      </div>

      {action && (
        <div className="shrink-0">
          {action}
        </div>
      )}
    </div>
  );
};