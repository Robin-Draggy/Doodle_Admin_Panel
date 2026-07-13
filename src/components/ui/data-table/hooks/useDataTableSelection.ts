import { useCallback, useMemo, useState } from "react";

type RowId = string | number;

interface UseDataTableSelectionProps<T> {
  data: T[];
  getRowId: (row: T) => RowId;
}

export function useDataTableSelection<T>({
  data,
  getRowId,
}: UseDataTableSelectionProps<T>) {
  const [selectedRows, setSelectedRows] = useState<Set<RowId>>(
    () => new Set()
  );

  const currentPageIds = useMemo(
    () => data.map(getRowId),
    [data, getRowId]
  );

  const isSelected = useCallback(
    (id: RowId) => selectedRows.has(id),
    [selectedRows]
  );

  const toggleRow = useCallback((id: RowId) => {
    setSelectedRows((previous) => {
      const next = new Set(previous);

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedRows((previous) => {
      const next = new Set(previous);

      const everySelected = currentPageIds.every((id) =>
        next.has(id)
      );

      if (everySelected) {
        currentPageIds.forEach((id) => next.delete(id));
      } else {
        currentPageIds.forEach((id) => next.add(id));
      }

      return next;
    });
  }, [currentPageIds]);

  const clearSelection = useCallback(() => {
    setSelectedRows(new Set());
  }, []);

  const selectedCount = selectedRows.size;

  const selectedIds = useMemo(
    () => Array.from(selectedRows),
    [selectedRows]
  );

  const allSelected = useMemo(() => {
    if (currentPageIds.length === 0) {
      return false;
    }

    return currentPageIds.every((id) =>
      selectedRows.has(id)
    );
  }, [currentPageIds, selectedRows]);

  const partiallySelected = useMemo(() => {
    if (currentPageIds.length === 0) {
      return false;
    }

    const selectedOnPage = currentPageIds.filter((id) =>
      selectedRows.has(id)
    ).length;

    return (
      selectedOnPage > 0 &&
      selectedOnPage < currentPageIds.length
    );
  }, [currentPageIds, selectedRows]);

  return {
    selectedRows,
    selectedIds,
    selectedCount,
    isSelected,
    toggleRow,
    toggleAll,
    clearSelection,
    allSelected,
    partiallySelected,
  };
}