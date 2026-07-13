import { useMemo, useState } from "react";
import type { DataTableColumn } from "../types";

export function useDataTableSearch<T>(
  data: T[],
  columns: DataTableColumn<T>[], // Add [] to make it an array
  getCellValue: (row: T, column: DataTableColumn<T>) => unknown,
) {
  const [search, setSearch] = useState("");
  const normalizedSearch = search.trim().toLowerCase();

  const filteredData = useMemo(() => {
    if (!normalizedSearch) {
      return data;
    }

    return data.filter((row) => {
      return columns.some((column) => {
        let value: unknown;

        if (column.searchAccessor) {
          value = column.searchAccessor(row);
        } else {
          value = getCellValue(row, column);
        }

        if (value == null) {
          return false;
        }

        return String(value).toLowerCase().includes(normalizedSearch);
      });
    });
  }, [columns, data, normalizedSearch, getCellValue]);

  return {
    search,
    setSearch,
    filteredData,
  };
}