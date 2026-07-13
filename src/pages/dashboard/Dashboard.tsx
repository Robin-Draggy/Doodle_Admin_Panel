import React from "react";
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';
import { DataTable } from "src/components/ui/data-table/DataTable";
import type { DataTableColumn } from "src/components/ui/data-table/types";
import { sampleData, type User } from "src/mockdata/dashboard.data";

const Dashboard: React.FC = () => {
  // Handler functions
  const handleView = (user: User) => {
    // Implement view logic
    console.log("View user:", user);
  };

  const handleEdit = (user: User) => {
    // Implement edit logic
    console.log("Edit user:", user);
  };

  const handleDelete = (user: User) => {
    // Implement delete logic with confirmation
      console.log("Delete user:", user);
  };

  // Action Buttons Component
  const ActionButtons: React.FC<{ user: User }> = ({ user }) => {
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleView(user)}
          className="p-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors duration-200"
          aria-label="View user"
        >
          <FaEye className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleEdit(user)}
          className="p-1.5 text-amber-600 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors duration-200"
          aria-label="Edit user"
        >
          <FaEdit className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleDelete(user)}
          className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200"
          aria-label="Delete user"
        >
          <FaTrash className="w-4 h-4" />
        </button>
      </div>
    );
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
        return <ActionButtons user={user} />;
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
      />
    </div>
  );
};

export default Dashboard;