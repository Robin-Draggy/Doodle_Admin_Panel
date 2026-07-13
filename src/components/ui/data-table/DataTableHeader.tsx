import { memo, type CSSProperties, type ReactNode } from "react";

import type { DataTableColumn } from "./types";

import { TABLE_ALIGNMENT } from "./utils/tableAlignment";

interface DataTableHeaderProps<T> {
  columns: DataTableColumn<T>[];
  onSort: (column: DataTableColumn<T>) => void;

  getSortIcon: (column: DataTableColumn<T>) => ReactNode;

  getAriaSort: (
    column: DataTableColumn<T>,
  ) => "ascending" | "descending" | "none";

  getSortLabel: (column: DataTableColumn<T>) => string;

  isSorted: (column: DataTableColumn<T>) => boolean;
}

 function DataTableHeaderComponent<T>({
  columns,
  onSort,
  getSortIcon,
  getAriaSort,
  getSortLabel,
  isSorted,
}: DataTableHeaderProps<T>) {
  return (
    <thead>
      <tr className="border-b border-border bg-gray-50 dark:bg-dark">
        {columns.map((column) => (
          <th
            key={column.id}
            scope="col"
            aria-sort={getAriaSort(column)}
            style={
              column.width
                ? ({ width: column.width } as CSSProperties)
                : undefined
            }
            className={`px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-300 ${TABLE_ALIGNMENT[column.align ?? "left"]} ${column.headerClassName ?? ""}`}
          >
            {column.sortable ? (
              <button
                type="button"
                onClick={() => onSort(column)}
                aria-label={getSortLabel(column)}
                className={`flex w-full items-center justify-between gap-2 select-none transition-colors hover:text-primary ${
                  isSorted(column) ? "font-semibold text-primary" : ""
                }`}
              >
                <span>{column.header}</span>

                {getSortIcon(column)}
              </button>
            ) : (
              column.header
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}


export const DataTableHeader = memo(DataTableHeaderComponent) as typeof DataTableHeaderComponent;