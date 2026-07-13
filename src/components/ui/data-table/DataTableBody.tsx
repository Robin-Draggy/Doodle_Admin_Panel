import type { ReactNode } from "react";
import { memo } from "react";
import type { DataTableColumn } from "./types";
import { TABLE_ALIGNMENT } from "./utils/tableAlignment";

interface DataTableBodyProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  loading: boolean;
  search: string;
  emptyMessage: string;
  getRowId?: (row: T) => string | number;
  renderCell: (row: T, column: DataTableColumn<T>) => ReactNode;
}

function DataTableBodyComponent<T>({
  data,
  columns,
  loading,
  search,
  emptyMessage,
  getRowId,
  renderCell,
}: DataTableBodyProps<T>) {
  if (loading) {
    return (
      <tbody>
        <tr>
          <td
            colSpan={columns.length}
            className="px-6 py-20 text-center text-sm text-gray-500 dark:text-gray-400"
          >
            <div className="flex items-center justify-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              Loading...
            </div>
          </td>
        </tr>
      </tbody>
    );
  }

  if (data.length === 0) {
    return (
      <tbody>
        <tr>
          <td
            colSpan={columns.length}
            className="px-6 py-20 text-center text-sm text-gray-500 dark:text-gray-400"
          >
            {search ? "No results found." : emptyMessage}
          </td>
        </tr>
      </tbody>
    );
  }

  return (
    <tbody>
      {data.map((row, index) => (
        <tr
          key={getRowId ? getRowId(row) : index}
          className="border-b border-border transition-colors hover:bg-gray-50 dark:hover:bg-dark/50 last:border-none"
        >
          {columns.map((column) => (
            <td
              key={column.id}
              className={`px-6 py-4 text-sm text-text ${TABLE_ALIGNMENT[column.align ?? "left"]} ${column.cellClassName ?? ""}`}
            >
              {renderCell(row, column)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

// Export with React.memo for performance optimization
export const DataTableBody = memo(DataTableBodyComponent) as typeof DataTableBodyComponent;