import { useCallback, useMemo } from "react";

import type { DataTableColumn, DataTableProps } from "./types";

import { DataTableBody } from "./DataTableBody";
import { DataTableBulkActions } from "./DataTableBulkActions";
import { DataTableHeader } from "./DataTableHeader";
import { DataTablePagination } from "./DataTablePagination";
import { DataTableToolbar } from "./DataTableToolbar";

import { useDataTablePagination } from "./hooks/useDataTablePagination";
import { useDataTableSearch } from "./hooks/useDataTableSearch";
import { useDataTableSelection } from "./hooks/useDataTableSelection";
import { useDataTableSorting } from "./hooks/useDataTableSorting";

import { createSelectionColumn } from "./utils/createSelectionColumn";
import { getCellValue } from "./utils/getCellValue";
import {
  getAriaSort,
  getSortIcon,
  getSortLabel,
  isSorted,
} from "./utils/sortHelpers";
import { createActionsColumn } from "./utils/createActionsColumn";

export function DataTable<T>({
  data,
  columns,
  loading = false,
  emptyMessage = "No data available.",
  initialPageSize = 10,
  pageSizeOptions = [5, 10, 25, 50],
  className = "",
  selectable = false,
  bulkActions,
  rowActions,
  getRowId,
}: DataTableProps<T>) {
  if (selectable && !getRowId) {
    throw new Error(
      "DataTable: 'getRowId' is required when 'selectable' is enabled.",
    );
  }

  const { search, setSearch, filteredData } = useDataTableSearch(
    data,
    columns,
    getCellValue,
  );

  const { sortedData, sortState, toggleSort } = useDataTableSorting(
    filteredData,
    columns,
    getCellValue,
  );

  const {
    paginatedData,
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    startItem,
    endItem,
    canGoPrevious,
    canGoNext,
    nextPage,
    previousPage,
    goToPage,
    setPageSize,
  } = useDataTablePagination(sortedData, {
    initialPageSize,
  });

  const {
    isSelected,
    toggleRow,
    toggleAll,
    allSelected,
    partiallySelected,
    selectedCount,
    clearSelection,
  } = useDataTableSelection({
    data: paginatedData,
    getRowId,
  });

  const displayData = useMemo(
    () => (loading ? [] : paginatedData),
    [loading, paginatedData],
  );

  const displayColumns = useMemo(() => {
    const result: DataTableColumn<T>[] = [];

    if (selectable) {
      result.push(
        createSelectionColumn({
          allSelected,
          partiallySelected,
          toggleAll,
          isSelected,
          toggleRow,
          getRowId,
        }),
      );
    }

    result.push(...columns);

    if (rowActions?.length) {
      result.push(
        createActionsColumn({
          actions: rowActions,
        }),
      );
    }

    return result;
  }, [
    columns,
    selectable,
    rowActions,
    allSelected,
    partiallySelected,
    toggleAll,
    isSelected,
    toggleRow,
    getRowId,
  ]);

  const sortIcon = useCallback(
    (column: DataTableColumn<T>) => getSortIcon(column, sortState),
    [sortState],
  );

  const ariaSort = useCallback(
    (column: DataTableColumn<T>) => getAriaSort(column, sortState),
    [sortState],
  );

  const sortLabel = useCallback(
    (column: DataTableColumn<T>) => getSortLabel(column, sortState),
    [sortState],
  );

  const sorted = useCallback(
    (column: DataTableColumn<T>) => isSorted(column, sortState),
    [sortState],
  );

  const renderCell = useCallback((row: T, column: DataTableColumn<T>) => {
    if (column.cell) {
      return column.cell({
        row,
        value: getCellValue(row, column),
      });
    }

    const value = getCellValue(row, column);

    return value == null ? "—" : String(value);
  }, []);

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-surface shadow-sm ${className}`}
    >
      <div className="overflow-x-auto">
        <DataTableToolbar search={search} onSearchChange={setSearch} />

        <DataTableBulkActions
          selectedCount={selectedCount}
          onClearSelection={clearSelection}
          actions={bulkActions}
        />

        <table className="min-w-full border-collapse">
          <DataTableHeader
            columns={displayColumns}
            onSort={toggleSort}
            getSortIcon={sortIcon}
            getAriaSort={ariaSort}
            getSortLabel={sortLabel}
            isSorted={sorted}
          />

          <DataTableBody
            data={displayData}
            columns={displayColumns}
            loading={loading}
            search={search}
            emptyMessage={emptyMessage}
            getRowId={getRowId}
            renderCell={renderCell}
          />
        </table>

        <DataTablePagination
          currentPage={currentPage}
          pageSize={pageSize}
          pageSizeOptions={pageSizeOptions}
          totalItems={totalItems}
          totalPages={totalPages}
          startItem={startItem}
          endItem={endItem}
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
          onPrevious={previousPage}
          onNext={nextPage}
          onPageChange={goToPage}
          onPageSizeChange={setPageSize}
        />
      </div>
    </div>
  );
}
