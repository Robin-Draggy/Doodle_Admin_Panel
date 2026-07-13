import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle, FiX } from "react-icons/fi";
import type { ReactNode } from "react";
import { PrimaryButton } from "../button/primary.button";

interface DataTableBulkActionsProps {
  selectedCount: number;
  onClearSelection: () => void;
  actions?: ReactNode;
}

export function DataTableBulkActions({
  selectedCount,
  onClearSelection,
  actions,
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
                {selectedCount} {selectedCount === 1 ? "item" : "items"} selected
              </span>
            </div>

            {actions && (
              <div className="flex flex-wrap items-center gap-2">
                {actions}
              </div>
            )}
          </div>

          <PrimaryButton onClick={onClearSelection}>
            <FiX size={16} />
          </PrimaryButton>
        </motion.div>
      )}
    </AnimatePresence>
  );
}