// components/TablePage.tsx (Generic Table Page Component)
import { useState } from "react";
import { FaTrash, FaFileExport, FaPlus } from "react-icons/fa";
import { DataTable } from "src/components/ui/data-table/DataTable";
import type { DataTableColumn } from "src/components/ui/data-table/types";
import { DeleteModal } from "src/components/ui/modal/Delete.modal";
import { ActionButtons } from "src/components/ui/button/action.buttons";
import { useTableActions } from "src/hooks/useTableActions";

export interface TablePageProps<T> {
  title: string;
  subtitle?: string;
  data: T[];
  columns: DataTableColumn<T>[];
  getRowId: (row: T) => string | number;
  actions?: {
    view?: boolean;
    edit?: boolean;
    delete?: boolean;
  };
  onView?: (item: T) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => Promise<void>;
  onBulkDelete?: (ids: Array<string | number>) => Promise<void>;
  onExport?: (ids: Array<string | number>) => void;
  onAdd?: () => void;
  addButtonLabel?: string;
  loading?: boolean;
  pageSizeOptions?: number[];
  selectable?: boolean;
  className?: string;
  emptyMessage?: string;
  // Delete modal customization
  deleteModalTitle?: string;
  deleteModalMessage?: string;
  deleteModalItemType?: string;
  bulkDeleteModalTitle?: string;
  bulkDeleteModalMessage?: string;
  bulkDeleteModalItemType?: string;
}

export function TablePage<T extends { id: string | number }>({
  title,
  subtitle,
  data,
  columns,
  getRowId,
  actions = { view: true, edit: true, delete: true },
  onView,
  onEdit,
  onDelete,
  onBulkDelete,
  onExport,
  onAdd,
  addButtonLabel = "Add New",
  loading = false,
  pageSizeOptions = [10, 25, 50, 100],
  selectable = true,
  className = "",
  emptyMessage = "No items found",
  deleteModalTitle = "Delete Item",
  deleteModalMessage = "Are you sure you want to delete this item?",
  deleteModalItemType = "Item",
  bulkDeleteModalTitle = "Delete Selected Items",
  bulkDeleteModalMessage = "Are you sure you want to delete the selected items?",
  bulkDeleteModalItemType = "Items",
}: TablePageProps<T>) {
  // Add local state for selected IDs
  const [localSelectedIds, setLocalSelectedIds] = useState<Array<string | number>>([]);

  const {
    isDeleteModalOpen,
    selectedItem,
    isBulkDeleteModalOpen,
    selectedIds,
    isLoading,
    handleView,
    handleEdit,
    handleDeleteClick,
    handleDeleteConfirm,
    handleBulkDeleteClick,
    handleBulkDeleteConfirm,
    handleBulkExport,
    setIsDeleteModalOpen,
    setSelectedItem,
    setIsBulkDeleteModalOpen,
    setSelectedIds,
  } = useTableActions({
    onView,
    onEdit,
    onDelete,
    onBulkDelete,
    onExport,
  });

  // Handle selection change from DataTable
  const handleSelectionChange = (selectedRowIds: Array<string | number>) => {
    setLocalSelectedIds(selectedRowIds);
    setSelectedIds(selectedRowIds);
  };

  // Prepare bulk actions
  const bulkActions = [];
  if (onBulkDelete) {
    bulkActions.push({
      label: "Delete",
      icon: <FaTrash />,
      variant: "danger" as const,
      onClick: (ids: Array<string | number>) => {
        setSelectedIds(ids);
        handleBulkDeleteClick(ids);
      },
    });
  }
  if (onExport) {
    bulkActions.push({
      label: "Export",
      icon: <FaFileExport />,
      variant: "secondary" as const,
      onClick: (ids: Array<string | number>) => {
        handleBulkExport(ids);
      },
    });
  }

  // Prepare action buttons for columns
  const actionColumn: DataTableColumn<T> = {
    id: "actions",
    header: "Actions",
    cell: ({ row }: { row: { original: T } }) => {
      const item = row.original;
      const actionList = [];
      if (actions.view) actionList.push("view");
      if (actions.edit) actionList.push("edit");
      if (actions.delete) actionList.push("delete");
      
      return (
        <ActionButtons
          item={item}
          onView={actions.view ? handleView : undefined}
          onEdit={actions.edit ? handleEdit : undefined}
          onDelete={actions.delete ? handleDeleteClick : undefined}
          actions={actionList as any}
        />
      );
    },
  };

  // Add action column to columns
  const tableColumns = [...columns, actionColumn];

  return (
    <div className={`w-full h-full ${className}`}>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {subtitle}
            </p>
          )}
        </div>
        {onAdd && (
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors duration-200"
          >
            <FaPlus className="w-4 h-4" />
            <span>{addButtonLabel}</span>
          </button>
        )}
      </div>

      {/* Table */}
      <DataTable
        data={data}
        columns={tableColumns}
        className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
        emptyMessage={emptyMessage}
        loading={loading}
        pageSizeOptions={pageSizeOptions}
        getRowId={getRowId}
        selectable={selectable}
        bulkActions={bulkActions.length > 0 ? bulkActions : undefined}
        onSelectionChange={handleSelectionChange}
      />

      {/* Single Delete Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedItem(null);
        }}
        onConfirm={handleDeleteConfirm}
        title={deleteModalTitle}
        message={deleteModalMessage}
        itemName={selectedItem ? (selectedItem as any).name || (selectedItem as any).title || undefined : undefined}
        itemType={deleteModalItemType}
        isDeleting={isLoading}
        confirmText={`Delete ${deleteModalItemType}`}
        cancelText="Cancel"
        variant="danger"
        size="md"
      />

      {/* Bulk Delete Modal */}
      <DeleteModal
        isOpen={isBulkDeleteModalOpen}
        onClose={() => {
          setIsBulkDeleteModalOpen(false);
          setSelectedIds([]);
          setLocalSelectedIds([]);
        }}
        onConfirm={handleBulkDeleteConfirm}
        title={bulkDeleteModalTitle}
        message={`${bulkDeleteModalMessage} (${selectedIds.length} selected)`}
        itemName={`${selectedIds.length} ${bulkDeleteModalItemType.toLowerCase()}`}
        itemType={bulkDeleteModalItemType}
        isDeleting={isLoading}
        confirmText={`Delete ${selectedIds.length} ${bulkDeleteModalItemType}`}
        cancelText="Cancel"
        variant="danger"
        size="md"
      />
    </div>
  );
}