import type { DataTableColumn } from "../types";
import { FiChevronDown, FiChevronsUp, FiChevronUp } from "react-icons/fi";

export interface SortState {
  columnId: string | null;
  direction: "asc" | "desc";
}

/**
 * Gets the appropriate sort icon for a column based on current sort state
 */
export const getSortIcon = <T,>(
  column: DataTableColumn<T>,
  sortState: SortState
) => {
  if (!column.sortable) {
    return null;
  }

  if (sortState.columnId !== column.id) {
    return <FiChevronsUp size={14} className="opacity-40" />;
  }

  return sortState.direction === "asc" ? (
    <FiChevronUp size={14} className="text-primary" />
  ) : (
    <FiChevronDown size={14} className="text-primary" />
  );
};
/**
 * Checks if a column is currently sorted
 */
export const isSorted = <T,>(
  column: DataTableColumn<T>,
  sortState: SortState
): boolean => {
  return sortState.columnId === column.id;
};

/**
 * Gets the ARIA sort attribute for accessibility
 */
export const getAriaSort = <T,>(
  column: DataTableColumn<T>,
  sortState: SortState
): "ascending" | "descending" | "none" => {
  if (sortState.columnId !== column.id) {
    return "none";
  }

  return sortState.direction === "asc" ? "ascending" : "descending";
};

/**
 * Gets the accessible label for the sort button
 */
export const getSortLabel = <T,>(
  column: DataTableColumn<T>,
  sortState: SortState
): string => {
  const title = typeof column.header === "string" ? column.header : column.id;

  if (sortState.columnId !== column.id) {
    return `Sort by ${title} ascending`;
  }

  if (sortState.direction === "asc") {
    return `Sort by ${title} descending`;
  }

  return `Clear sorting for ${title}`;
};

/**
 * Determines if a column is sortable (has sorting enabled)
 */
export const isSortable = <T,>(
  column: DataTableColumn<T>
): boolean => {
  return column.sortable !== false;
};