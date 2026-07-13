import type { DataTableColumn } from "../types";

export function getCellValue<T>(
  row: T,
  column: DataTableColumn<T>,
): unknown {
  if (column.accessorFn) {
    return column.accessorFn(row);
  }

  if (column.accessorKey) {
    return row[column.accessorKey];
  }

  return undefined;
}