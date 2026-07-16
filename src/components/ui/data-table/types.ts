import type { ReactNode } from "react";

export type DataTableAlign = "left" | "center" | "right";

export interface DataTableCellContext<T> {
  row: T;
  value: unknown;
}

interface BaseColumn<T> {
  id: string;
  header: ReactNode;
  cell?: (context: DataTableCellContext<T>) => ReactNode;
  sortable?: boolean;
  sortAccessor?: (row: T) => string | number | Date | boolean;
  searchAccessor?: (row: T) => string;
  width?: string;
  align?: DataTableAlign;
  headerClassName?: string;
  cellClassName?: string;
}

export interface AccessorKeyColumn<T> extends BaseColumn<T> {
  accessorKey: keyof T;
  accessorFn?: never;
}

export interface AccessorFnColumn<T> extends BaseColumn<T> {
  accessorFn: (row: T) => unknown;
  accessorKey?: never;
}

export type DataTableColumn<T> = AccessorKeyColumn<T> | AccessorFnColumn<T>;

export interface DataTableProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  loading?: boolean;
  emptyMessage?: string;
  pageSizeOptions?: number[];
  initialPageSize?: number;
  className?: string;
  selectable?: boolean;
  bulkActions?: ReactNode;
  getRowId?: (row: T) => string | number;
}

export interface DataTablePaginationProps {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;

  startItem: number;
  endItem: number;

  canGoPrevious: boolean;
  canGoNext: boolean;

  pageSizeOptions?: number[];

  onPrevious: () => void;
  onNext: () => void;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export interface BuildPagesOptions {
  totalPages: number;
  currentPage: number;
}


export interface BulkAction {
  label: string;
  icon?: React.ReactNode;

  variant?: "primary" | "danger" | "secondary";

  onClick: (selectedIds: Array<string | number>) => void;
}