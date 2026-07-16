import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle, FiX } from "react-icons/fi";
import type { BulkAction } from "./types";
import { BulkActionButton, OutlineBulkActionButton } from "../button/bulk.button";

interface DataTableBulkActionsProps {
  selectedCount: number;
  selectedIds: Array<string | number>;
  actions?: BulkAction[];
  onClearSelection: () => void;
}

export function DataTableBulkActions({
  selectedCount,
  onClearSelection,
  actions,
  selectedIds,
}: DataTableBulkActionsProps) {
  return (
    <AnimatePresence initial={false}>
      {selectedCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col gap-4 border-b border-border bg-red-50 px-6 py-4 dark:bg-dark lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
              <FiCheckCircle size={16} />
              <span>
                {selectedCount} {selectedCount === 1 ? "item" : "items"}{" "}
                selected
              </span>
            </div>

            {actions?.map((action, index) => {
              // First action uses filled style, rest use outline
              const isFirst = index === 0;
              const ButtonComponent = isFirst ? BulkActionButton : OutlineBulkActionButton;
              
              return (
                <ButtonComponent
                  key={action.label}
                  label={action.label}
                  icon={action.icon}
                  variant={action.variant || "primary"}
                  onClick={action.onClick}
                  selectedIds={selectedIds}
                />
              );
            })}
          </div>

          <button
            onClick={onClearSelection}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <FiX size={16} />
            <span>Clear Selection</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}