import { useCallback, useRef, useState } from "react";
import { FiMoreVertical } from "react-icons/fi";

import type { RowAction } from "./types";

import { RowActionsMenu } from "./RowActionsMenu";

interface RowActionsProps<T> {
  row: T;
  actions: RowAction<T>[];
}

export function RowActions<T>({
  row,
  actions,
}: RowActionsProps<T>) {
  const [open, setOpen] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);

  const openMenu = useCallback(() => {
    setOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setOpen((previous) => !previous);
  }, []);

  return (
    <div className="relative inline-flex">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Row actions"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={toggleMenu}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-gray-100 hover:text-primary dark:hover:bg-dark"
      >
        <FiMoreVertical size={18} />
      </button>

      <RowActionsMenu
        open={open}
        row={row}
        actions={actions}
        anchorRef={buttonRef}
        onClose={closeMenu}
      />
    </div>
  );
}