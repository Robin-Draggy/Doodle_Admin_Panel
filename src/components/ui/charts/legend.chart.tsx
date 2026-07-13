import type { FC } from "react";

interface ChartLegendItem {
  label: string;
  color: string;
  value?: string | number;
}

interface ChartLegendProps {
  items: ChartLegendItem[];
}

export const ChartLegend: FC<ChartLegendProps> = ({
  items,
}) => {
  return (
    <div
      className="
        mt-6
        flex
        flex-wrap
        items-center
        gap-x-6
        gap-y-3
      "
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2"
        >
          <span
            className="
              h-3
              w-3
              rounded-full
              shrink-0
            "
            style={{
              backgroundColor: item.color,
            }}
          />

          <span
            className="
              text-sm
              font-medium
              text-gray-500
              dark:text-gray-400
            "
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};