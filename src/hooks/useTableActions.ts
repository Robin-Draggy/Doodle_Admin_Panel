// hooks/useTableActions.ts
import { useState } from "react";

interface UseTableActionsProps<T> {
  onDelete?: (item: T) => Promise<void>;
  onBulkDelete?: (ids: Array<string | number>) => Promise<void>;
  onView?: (item: T) => void;
  onEdit?: (item: T) => void;
  onExport?: (ids: Array<string | number>) => void;
}

export function useTableActions<T extends { id: string | number }>({
  onDelete,
  onBulkDelete,
  onView,
  onEdit,
  onExport,
}: UseTableActionsProps<T>) {
  // Single delete states
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  
  // Bulk delete states
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Array<string | number>>([]);
  
  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  const handleView = (item: T) => {
    onView?.(item);
  };

  const handleEdit = (item: T) => {
    onEdit?.(item);
  };

  const handleDeleteClick = (item: T) => {
    setSelectedItem(item);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!onDelete || !selectedItem) return;
    setIsLoading(true);
    try {
      await onDelete(selectedItem);
      setIsDeleteModalOpen(false);
      setSelectedItem(null);
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBulkDeleteClick = (ids: Array<string | number>) => {
    setSelectedIds(ids);
    setIsBulkDeleteModalOpen(true);
  };

  const handleBulkDeleteConfirm = async () => {
    if (!onBulkDelete) return;
    setIsLoading(true);
    try {
      await onBulkDelete(selectedIds);
      setIsBulkDeleteModalOpen(false);
      setSelectedIds([]);
    } catch (error) {
      console.error("Bulk delete failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBulkExport = (ids: Array<string | number>) => {
    onExport?.(ids);
  };

  return {
    // States
    isDeleteModalOpen,
    selectedItem,
    isBulkDeleteModalOpen,
    selectedIds,
    isLoading,
    
    // Handlers
    handleView,
    handleEdit,
    handleDeleteClick,
    handleDeleteConfirm,
    handleBulkDeleteClick,
    handleBulkDeleteConfirm,
    handleBulkExport,
    
    // Setters
    setIsDeleteModalOpen,
    setSelectedItem,
    setIsBulkDeleteModalOpen,
    setSelectedIds,
  };
}