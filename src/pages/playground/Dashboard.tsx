import React, { useState } from "react";
import { FaTrash, FaFileExport } from "react-icons/fa";
import { ActionButtons } from "src/components/ui/button/action.buttons";
import { DataTable } from "src/components/ui/data-table/DataTable";
import type { DataTableColumn } from "src/components/ui/data-table/types";
import { DeleteModal } from "src/components/ui/modal/Delete.modal";
import { sampleData, type User } from "src/mockdata/dashboard.data";

const Dashboard: React.FC = () => {
  // Single delete states
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  // Bulk delete states
  const [isBulkDeleteModalOpen, setIsBulkDeleteModalOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Array<string | number>>([]);
  
  // Loading state
  const [isDeleting, setIsDeleting] = useState(false);

  // Handler functions
  const handleView = (user: User) => {
    // Implement view logic
    console.log("View user:", user);
  };

  const handleEdit = (user: User) => {
    // Implement edit logic
    console.log("Edit user:", user);
  };

  // Single delete handlers
  const handleDeleteClick = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      // Your delete API call
      // await deleteUser(selectedUser?.id);
      console.log("Deleted user:", selectedUser);
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
      // Optionally refresh data or show success message
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  // Bulk delete handlers
  const handleBulkDeleteClick = (ids: Array<string | number>) => {
    setSelectedIds(ids);
    setIsBulkDeleteModalOpen(true);
  };

  const handleBulkDeleteConfirm = async () => {
    setIsDeleting(true);
    try {
      // Your bulk delete API call
      // await deleteMultipleUsers(selectedIds);
      console.log("Deleted users:", selectedIds);
      setIsBulkDeleteModalOpen(false);
      setSelectedIds([]);
      // Optionally refresh data or show success message
    } catch (error) {
      console.error("Bulk delete failed:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  // Bulk export handler
  const handleBulkExport = (ids: Array<string | number>) => {
    console.log("Bulk Export", ids);
    // Your bulk export logic here
  };


  const columns: DataTableColumn<User>[] = [
    {
      id: "name",
      header: "Full Name",
      accessorFn: (row: User) => `${row.firstName} ${row.lastName}`,
      sortable: true,
    },
    {
      id: "email",
      header: "Email",
      accessorKey: "email" as keyof User,
      sortable: true,
    },
    {
      id: "role",
      header: "Role",
      accessorKey: "role" as keyof User,
      sortable: true,
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status" as keyof User,
      cell: ({ value }: { value: unknown }) => {
        const status = value as string;
        const statusColors = {
          active:
            "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
          inactive: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
          pending:
            "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
        };
        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status as keyof typeof statusColors]}`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
      sortable: true,
    },
    {
      id: "lastActive",
      header: "Last Active",
      accessorKey: "lastActive" as keyof User,
      sortable: true,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: { row: { original: User } }) => {
        const user = row.original;
        return (
          <ActionButtons
            item={user}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            actions={[ "edit", "delete"]} // All actions
          />
        );
      },
    },
  ];

  return (
    <div className="w-full h-[83vh] p-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text">Dashboard</h1>
        <p className="text-secondary">Manage your users and data</p>
      </div>

      <DataTable
        data={sampleData}
        columns={columns}
        className="bg-surface rounded-xl border border-border"
        emptyMessage="No users found"
        loading={false}
        pageSizeOptions={[10, 25, 50, 100]}
        getRowId={(row) => row.id}
        selectable
        bulkActions={[
          {
            label: "Delete",
            icon: <FaTrash />,
            variant: "danger",
            onClick: handleBulkDeleteClick,
          },
          {
            label: "Export",
            icon: <FaFileExport />,
            variant: "secondary",
            onClick: handleBulkExport,
          },
        ]}
      />

      {/* Single Delete Modal */}
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedUser(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete User"
        message="Are you sure you want to delete this user? This will remove all their data from the system."
        itemName={selectedUser ? `${selectedUser.firstName} ${selectedUser.lastName}` : undefined}
        itemType="User"
        isDeleting={isDeleting}
        confirmText="Delete User"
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
        }}
        onConfirm={handleBulkDeleteConfirm}
        title="Delete Selected Users"
        message={`Are you sure you want to delete ${selectedIds.length} selected users? This will remove all their data from the system.`}
        itemName={`${selectedIds.length} users`}
        itemType="Users"
        isDeleting={isDeleting}
        confirmText={`Delete ${selectedIds.length} Users`}
        cancelText="Cancel"
        variant="danger"
        size="md"
      />
    </div>
  );
};

export default Dashboard;