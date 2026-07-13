import { useEffect, useMemo, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { RowAction } from "./types";

import { RowActionItem } from "./RowActionItem";

interface RowActionsMenuProps<T> {
  open: boolean;
  row: T;
  actions: RowAction<T>[];
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

export function RowActionsMenu<T>({
  open,
  row,
  actions,
  anchorRef,
  onClose,
}: RowActionsMenuProps<T>) {
  const menuRef = useRef<HTMLDivElement>(null);

  const visibleActions = useMemo(
    () => actions.filter((action) => !action.hidden),
    [actions],
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        menuRef.current?.contains(target) ||
        anchorRef.current?.contains(target)
      ) {
        return;
      }

      onClose();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, anchorRef, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.96, y: -6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -6 }}
          transition={{ duration: 0.16 }}
          className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border border-border bg-surface p-2 shadow-xl"
        >
          {visibleActions.map((action) => (
            <RowActionItem
              key={action.id}
              action={action}
              row={row}
              onClose={onClose}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}