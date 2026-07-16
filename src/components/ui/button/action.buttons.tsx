import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export type ActionButtonType = "view" | "edit" | "delete";

export interface ActionButtonsProps<T> {
  item: T;
  onView?: (item: T) => void;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  actions?: ActionButtonType[];
  viewLabel?: string;
  editLabel?: string;
  deleteLabel?: string;
  className?: string;
  buttonSize?: "sm" | "md" | "lg";
  iconSize?: number;
}

export function ActionButtons<T>({
  item,
  onView,
  onEdit,
  onDelete,
  actions = ["view", "edit", "delete"],
  viewLabel = "View",
  editLabel = "Edit",
  deleteLabel = "Delete",
  className = "",
  buttonSize = "sm",
  iconSize = 4,
}: ActionButtonsProps<T>) {
  const buttonSizes = {
    sm: "p-1.5",
    md: "p-2",
    lg: "p-2.5",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const buttonClass = buttonSizes[buttonSize];
  const iconClass = iconSizes[buttonSize];

  const buttonMap = {
    view: {
      enabled: !!onView && actions.includes("view"),
      component: (
        <button
          key="view"
          onClick={() => onView?.(item)}
          className={`${buttonClass} text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors duration-200`}
          aria-label={viewLabel}
        >
          <FaEye className={iconClass} />
        </button>
      ),
    },
    edit: {
      enabled: !!onEdit && actions.includes("edit"),
      component: (
        <button
          key="edit"
          onClick={() => onEdit?.(item)}
          className={`${buttonClass} text-amber-600 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors duration-200`}
          aria-label={editLabel}
        >
          <FaEdit className={iconClass} />
        </button>
      ),
    },
    delete: {
      enabled: !!onDelete && actions.includes("delete"),
      component: (
        <button
          key="delete"
          onClick={() => onDelete?.(item)}
          className={`${buttonClass} text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200`}
          aria-label={deleteLabel}
        >
          <FaTrash className={iconClass} />
        </button>
      ),
    },
  };

  const visibleButtons = Object.values(buttonMap)
    .filter((btn) => btn.enabled)
    .map((btn) => btn.component);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {visibleButtons}
    </div>
  );
}