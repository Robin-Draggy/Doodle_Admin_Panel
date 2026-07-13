import type { ReactNode } from "react";
import { FiSearch } from "react-icons/fi";

interface DataTableToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
}

export function DataTableToolbar({
  search,
  onSearchChange,
  searchPlaceholder = "Search...",
  leftSlot,
  rightSlot,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border bg-white p-4 dark:bg-dark-light lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative w-full max-w-md">
          <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />

          <input
            type="text"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-11 w-full rounded-xl border border-border bg-transparent pl-10 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 dark:text-white"
          />
        </div>

        {leftSlot && (
          <div className="flex flex-wrap items-center gap-2">
            {leftSlot}
          </div>
        )}
      </div>

      {rightSlot && (
        <div className="flex flex-wrap items-center justify-end gap-2">
          {rightSlot}
        </div>
      )}
    </div>
  );
}