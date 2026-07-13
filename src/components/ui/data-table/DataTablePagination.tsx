import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";
import { buildPages } from "./utils/buildPagination";
import type { DataTablePaginationProps } from "./types";
import { memo } from "react";

function DataTablePaginationComponent({
  currentPage,
  pageSize,
  totalItems,
  totalPages,
  startItem,
  endItem,
  canGoPrevious,
  canGoNext,
  pageSizeOptions = [10, 25, 50, 100],
  onPrevious,
  onNext,
  onPageChange,
  onPageSizeChange,
}: DataTablePaginationProps) {

  const pages = buildPages({ totalPages, currentPage });

  return (
    <div className="flex flex-col gap-4 border-t border-border px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Left */}
      <div className="text-sm text-gray-500 dark:text-gray-400">
        Showing{" "}
        <span className="font-semibold text-dark dark:text-white">
          {startItem}
        </span>{" "}
        -{" "}
        <span className="font-semibold text-dark dark:text-white">
          {endItem}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-dark dark:text-white">
          {totalItems}
        </span>
      </div>

      {/* Right */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500 dark:text-gray-400">Rows</span>

          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="rounded-lg border border-border bg-transparent px-3 py-2 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 dark:text-white"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onPageChange(1)}
            disabled={!canGoPrevious}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border transition hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-dark"
          >
            <FiChevronsLeft size={16} />
          </button>

          <button
            type="button"
            onClick={onPrevious}
            disabled={!canGoPrevious}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border transition hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-dark"
          >
            <FiChevronLeft size={16} />
          </button>

          {pages.map((page, index) =>
            page === "..." ? (
              <span key={`ellipsis-${index}`} className="px-2 text-gray-400">
                ...
              </span>
            ) : (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm transition ${currentPage === page ? "bg-primary font-semibold text-white" : "border border-border hover:bg-gray-100 dark:hover:bg-dark"}`}
              >
                {page}
              </button>
            ),
          )}

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border transition hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-dark"
          >
            <FiChevronRight size={16} />
          </button>

          <button
            type="button"
            onClick={() => onPageChange(totalPages)}
            disabled={!canGoNext}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border transition hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-40 dark:hover:bg-dark"
          >
            <FiChevronsRight size={16} />
          </button>
        </nav>
      </div>
    </div>
  );
}

export const DataTablePagination = memo(DataTablePaginationComponent) as typeof DataTablePaginationComponent;