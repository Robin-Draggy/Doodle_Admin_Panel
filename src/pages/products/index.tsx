// pages/Products.tsx (Product Page using the generic TablePage)
import React from "react";
import { TablePage } from "src/components/shared/table/Table";
import type { DataTableColumn } from "src/components/ui/data-table/types";
import { sampleProducts, type Product } from "src/mockdata/products.data";

export const Products: React.FC = () => {

  const columns: DataTableColumn<Product>[] = [
  {
    id: "title",
    header: "Product Name",
    accessorKey: "title",
    sortable: true,
  },
  {
    id: "brand",
    header: "Brand",
    accessorKey: "brand",
    sortable: true,
  },
  {
    id: "category",
    header: "Category",
    accessorKey: "category",
    sortable: true,
    cell: ({ value }) => {
      const category = value as string;
      return (
        <span className="px-2 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-medium">
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>
      );
    },
  },
  {
    id: "price",
    header: "Price",
    accessorKey: "price",
    cell: ({ value, row }) => {
      const price = value as number;
      const discountPrice = (row as any).original?.discountPrice;
      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900 dark:text-white">
            ৳{price.toLocaleString()}
          </span>
          {discountPrice && discountPrice < price && (
            <span className="text-xs text-gray-500 dark:text-gray-400 line-through">
              ৳{discountPrice.toLocaleString()}
            </span>
          )}
        </div>
      );
    },
    sortable: true,
  },
  {
    id: "discountPrice",
    header: "Discount",
    accessorKey: "discountPrice",
    cell: ({ value, row }) => {
      const price = (row as any).original?.price;
      const discountPrice = value as number;
      if (!discountPrice || discountPrice >= price) {
        return <span className="text-gray-400 dark:text-gray-500">-</span>;
      }
      const discountPercent = Math.round(((price - discountPrice) / price) * 100);
      return (
        <span className="px-2 py-1 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-xs font-semibold">
          {discountPercent}% OFF
        </span>
      );
    },
    sortable: true,
  },
  {
    id: "stock",
    header: "Stock",
    accessorKey: "stock",
    cell: ({ value, row }) => {
      const stock = value as number;
      const lowStockThreshold = (row as any).original?.lowStockThreshold || 5;
      const soldCount = (row as any).original?.soldCount || 0;
      
      let stockColor = "text-green-600 dark:text-green-400";
      let bgColor = "bg-green-100 dark:bg-green-900/30";
      
      if (stock === 0) {
        stockColor = "text-red-600 dark:text-red-400";
        bgColor = "bg-red-100 dark:bg-red-900/30";
      } else if (stock <= lowStockThreshold) {
        stockColor = "text-yellow-600 dark:text-yellow-400";
        bgColor = "bg-yellow-100 dark:bg-yellow-900/30";
      }
      
      return (
        <div className="flex flex-col">
          <span className={`font-medium ${stockColor}`}>
            {stock} units
          </span>
          {stock <= lowStockThreshold && stock > 0 && (
            <span className="text-xs text-yellow-600 dark:text-yellow-400">
              Low stock
            </span>
          )}
          {stock === 0 && (
            <span className="text-xs text-red-600 dark:text-red-400">
              Out of stock
            </span>
          )}
          {soldCount > 0 && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {soldCount} sold
            </span>
          )}
        </div>
      );
    },
    sortable: true,
  },
  {
    id: "status",
    header: "Status",
    accessorKey: "status",
    cell: ({ value }) => {
      const status = value as string;
      const statusColors = {
        published: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
        draft: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
        "out-of-stock": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      };
      const statusLabels = {
        published: "Published",
        draft: "Draft",
        "out-of-stock": "Out of Stock",
      };
      
      const colorClass = statusColors[status as keyof typeof statusColors] || statusColors.draft;
      const label = statusLabels[status as keyof typeof statusLabels] || status;
      
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
          {label}
        </span>
      );
    },
    sortable: true,
  },
  {
    id: "isFeatured",
    header: "Featured",
    accessorKey: "isFeatured",
    cell: ({ value }) => {
      const isFeatured = value as boolean;
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          isFeatured 
            ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" 
            : "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400"
        }`}>
          {isFeatured ? "★ Featured" : "—"}
        </span>
      );
    },
    sortable: true,
  },
];

  // Handlers
  const handleView = (product: Product) => {
    console.log("View product:", product);
  };

  const handleEdit = (product: Product) => {
    console.log("Edit product:", product);
  };

  const handleDelete = async (product: Product) => {
    // Your delete API call
    console.log("Delete product:", product);
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleBulkDelete = async (ids: Array<string | number>) => {
    // Your bulk delete API call
    console.log("Bulk delete products:", ids);
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  const handleExport = (ids: Array<string | number>) => {
    console.log("Export products:", ids);
  };

  const handleAddProduct = () => {
    console.log("Add new product");
  };

  return (
    <>
    <div className="w-full h-[83vh] p-4">
    <TablePage
      title="Products"
      subtitle="Manage your product catalog"
      data={sampleProducts}
      columns={columns}
      getRowId={(row) => row._id}
      actions={{ view: true, edit: true, delete: true }}
      onView={handleView}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onBulkDelete={handleBulkDelete}
      onExport={handleExport}
      onAdd={handleAddProduct}
      addButtonLabel="Add Product"
      deleteModalTitle="Delete Product"
      deleteModalMessage="Are you sure you want to delete this product? This action cannot be undone."
      deleteModalItemType="Product"
      bulkDeleteModalTitle="Delete Selected Products"
      bulkDeleteModalMessage="Are you sure you want to delete the selected products?"
      bulkDeleteModalItemType="Products"
    />
    </div>
    </>
  );
};
