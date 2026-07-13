import type {
  NameType,
  ValueType,
} from "recharts/types/component/DefaultTooltipContent";
import type { TooltipContentProps } from "recharts";

export function ChartTooltip({
  active,
  payload,
  label,
}: TooltipContentProps<ValueType, NameType>) {
  if (!active || !payload?.length) {
    return null;
  }

  return (
    <div className="rounded-xl border border-border bg-white px-4 py-3 shadow-lg dark:bg-dark-light">
      <p className="mb-2 text-sm font-semibold text-dark dark:text-white">
        {label}
      </p>

      {payload.map((entry, index) => (
        <div
          key={`${String(entry.dataKey)}-${index}`}
          className="flex items-center justify-between gap-8"
        >
          <span
            className="text-sm"
            style={{ color: entry.color }}
          >
            {entry.name}
          </span>

          <span className="font-semibold">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}