// BulkActionButton.tsx
import React from "react";

export interface BulkAction {
  label: string;
  icon?: React.ReactNode;
  variant?: "primary" | "danger" | "secondary";
  onClick: (selectedIds: Array<string | number>) => void;
}

export interface BulkActionButtonProps {
  label: string;
  icon?: React.ReactNode;
  variant?: "primary" | "danger" | "secondary";
  onClick: (selectedIds: Array<string | number>) => void;
  selectedIds: Array<string | number>;
  disabled?: boolean;
  className?: string;
}

export const BulkActionButton: React.FC<BulkActionButtonProps> = ({
  label,
  icon,
  variant = "primary",
  onClick,
  selectedIds,
  disabled = false,
  className = "",
}) => {
  // Define variant styles
  const variantStyles = {
    primary: {
      bg: "bg-primary hover:bg-primary/90",
      text: "text-white",
      border: "border-primary",
      hoverBg: "hover:bg-primary/90",
    },
    danger: {
      bg: "bg-red-600 hover:bg-red-700",
      text: "text-white",
      border: "border-red-600",
      hoverBg: "hover:bg-red-700",
    },
    secondary: {
      bg: "bg-gray-600 hover:bg-gray-700",
      text: "text-white",
      border: "border-gray-600",
      hoverBg: "hover:bg-gray-700",
    },
  };

  const styles = variantStyles[variant];
  const isDisabled = disabled || selectedIds.length === 0;

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => onClick(selectedIds)}
      className={`
        transition-all duration-300 cursor-pointer font-medium text-sm px-6 py-3 
        rounded-xl border disabled:cursor-not-allowed disabled:opacity-50
        ${styles.bg} ${styles.text} ${styles.border}
        flex items-center gap-2
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg"}
        ${className}
      `}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{label}</span>
      {selectedIds.length > 0 && (
        <span className="ml-1 bg-white/20 px-2 py-0.5 rounded-full text-xs font-normal">
          {selectedIds.length}
        </span>
      )}
    </button>
  );
};

// Outline version
export interface OutlineBulkActionButtonProps {
  label: string;
  icon?: React.ReactNode;
  variant?: "primary" | "danger" | "secondary";
  onClick: (selectedIds: Array<string | number>) => void;
  selectedIds: Array<string | number>;
  disabled?: boolean;
  className?: string;
}

export const OutlineBulkActionButton: React.FC<OutlineBulkActionButtonProps> = ({
  label,
  icon,
  variant = "primary",
  onClick,
  selectedIds,
  disabled = false,
  className = "",
}) => {
  const variantStyles = {
    primary: {
      bg: "hover:bg-primary",
      text: "text-primary hover:text-white",
      border: "border-primary",
    },
    danger: {
      bg: "hover:bg-red-600",
      text: "text-red-600 hover:text-white",
      border: "border-red-600",
    },
    secondary: {
      bg: "hover:bg-gray-600",
      text: "text-gray-600 hover:text-white",
      border: "border-gray-600",
    },
  };

  const styles = variantStyles[variant];
  const isDisabled = disabled || selectedIds.length === 0;

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => onClick(selectedIds)}
      className={`
        transition-all duration-300 cursor-pointer font-medium text-sm px-6 py-3 
        rounded-xl border disabled:cursor-not-allowed disabled:opacity-50
        ${styles.bg} ${styles.text} ${styles.border}
        flex items-center gap-2 bg-transparent
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:shadow-lg"}
        ${className}
      `}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{label}</span>
      {selectedIds.length > 0 && (
        <span className="ml-1 bg-gray-200 dark:bg-gray-700 px-2 py-0.5 rounded-full text-xs font-normal">
          {selectedIds.length}
        </span>
      )}
    </button>
  );
};

// Compact version
export interface CompactBulkActionButtonProps {
  label: string;
  icon?: React.ReactNode;
  variant?: "primary" | "danger" | "secondary";
  onClick: (selectedIds: Array<string | number>) => void;
  selectedIds: Array<string | number>;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export const CompactBulkActionButton: React.FC<CompactBulkActionButtonProps> = ({
  label,
  icon,
  variant = "primary",
  onClick,
  selectedIds,
  disabled = false,
  className = "",
  size = "md",
}) => {
  const variantStyles = {
    primary: {
      bg: "bg-primary hover:bg-primary/90",
      text: "text-white",
      border: "border-primary",
    },
    danger: {
      bg: "bg-red-600 hover:bg-red-700",
      text: "text-white",
      border: "border-red-600",
    },
    secondary: {
      bg: "bg-gray-600 hover:bg-gray-700",
      text: "text-white",
      border: "border-gray-600",
    },
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const styles = variantStyles[variant];
  const sizeClass = sizeStyles[size];
  const isDisabled = disabled || selectedIds.length === 0;

  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={() => onClick(selectedIds)}
      className={`
        transition-all duration-300 cursor-pointer font-medium 
        rounded-lg border disabled:cursor-not-allowed disabled:opacity-50
        ${styles.bg} ${styles.text} ${styles.border}
        flex items-center gap-1.5
        ${sizeClass}
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:shadow-md"}
        ${className}
      `}
    >
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{label}</span>
      {selectedIds.length > 0 && (
        <span className="ml-0.5 bg-white/20 px-1.5 py-0.5 rounded-full text-xs">
          {selectedIds.length}
        </span>
      )}
    </button>
  );
};