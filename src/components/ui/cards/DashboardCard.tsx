import type { FC, ReactNode } from "react";
import clsx from "clsx";

interface DashboardCardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
}

export const DashboardCard: FC<DashboardCardProps> = ({
  title,
  subtitle,
  action,
  className,
  children,
}) => {
  return (
    <section
      className={clsx(
        "rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md dark:bg-dark-light",
        className
      )}
    >
      {(title || subtitle || action) && (
        <div className="mb-6 flex items-start justify-between">
          <div>
            {title && (
              <h2 className="text-lg font-semibold text-dark dark:text-white">
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="mt-1 text-sm text-gray-500">
                {subtitle}
              </p>
            )}
          </div>

          {action}
        </div>
      )}

      {children}
    </section>
  );
};