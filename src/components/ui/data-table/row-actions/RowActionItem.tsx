import type { MouseEvent } from "react";

import type { RowAction } from "./types";

interface RowActionItemProps<T> {
  action: RowAction<T>;
  row: T;
  onClose: () => void;
}

const VARIANT_CLASSES = {
  default: "text-text hover:bg-gray-100 dark:hover:bg-dark",
  primary: "text-primary hover:bg-primary/10",
  success: "text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20",
  warning: "text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-900/20",
  danger: "text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20",
} as const;

export function RowActionItem<T>({
  action,
  row,
  onClose,
}: RowActionItemProps<T>) {
  if (action.hidden) {
    return null;
  }

  const Icon = action.icon;

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (action.disabled) {
      return;
    }

    await action.onClick(row);

    onClose();
  };

  return (
    <>
      {action.dividerAbove && (
        <div className="my-1 border-t border-border" />
      )}

      <button
        type="button"
        disabled={action.disabled}
        onClick={handleClick}
        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[action.variant ?? "default"]}`}
      >
        {Icon && <Icon size={16} className="shrink-0" />}

        <span>{action.label}</span>
      </button>
    </>
  );
}