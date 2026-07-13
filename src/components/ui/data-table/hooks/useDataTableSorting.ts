import { useMemo, useState } from "react";

import type { DataTableColumn } from "../types";

export type SortDirection = "asc" | "desc";

export interface SortState {
  columnId: string | null;
  direction: SortDirection;
}

export function useDataTableSorting<T>(
  data: T[],
  columns: DataTableColumn<T>[],
  getCellValue: (row: T, column: DataTableColumn<T>) => unknown,
) {
  const [sortState, setSortState] = useState<SortState>({
    columnId: null,
    direction: "asc",
  });

  const getSortValue = (row: T, column: DataTableColumn<T>): unknown => {
    if (column.sortAccessor) {
      return column.sortAccessor(row);
    }

    return getCellValue(row, column);
  };

  const compareValues = (first: unknown, second: unknown): number => {
    if (first == null && second == null) {
      return 0;
    }

    if (first == null) {
      return -1;
    }

    if (second == null) {
      return 1;
    }

    if (typeof first === "number" && typeof second === "number") {
      return first - second;
    }

    if (first instanceof Date && second instanceof Date) {
      return first.getTime() - second.getTime();
    }

    if (typeof first === "boolean" && typeof second === "boolean") {
      return Number(first) - Number(second);
    }

    return String(first).localeCompare(String(second), undefined, {
      numeric: true,
      sensitivity: "base",
    });
  };

  const sortedData = useMemo(() => {
    if (!sortState.columnId) {
      return data;
    }

    const column = columns.find((column) => column.id === sortState.columnId);

    if (!column) {
      return data;
    }

    const sorted = [...data];

    sorted.sort((firstRow, secondRow) => {
      const firstValue = getSortValue(firstRow, column);
      const secondValue = getSortValue(secondRow, column);

      const comparison = compareValues(firstValue, secondValue);

      return sortState.direction === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [columns, data, sortState]);

  const toggleSort = (column: DataTableColumn<T>) => {
    if (!column.sortable) {
      return;
    }

    setSortState((previous) => {
      if (previous.columnId !== column.id) {
        return {
          columnId: column.id,
          direction: "asc",
        };
      }

      if (previous.direction === "asc") {
        return {
          columnId: column.id,
          direction: "desc",
        };
      }

      return {
        columnId: null,
        direction: "asc",
      };
    });
  };

  return {
    sortedData,
    sortState,
    toggleSort,
  };
}
