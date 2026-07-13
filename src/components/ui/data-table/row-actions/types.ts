import type { ComponentType } from "react";
import type { IconBaseProps } from "react-icons";

export type RowActionVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger";

export interface RowAction<T> {
  id: string;

  label: string;

  icon?: ComponentType<IconBaseProps>;

  variant?: RowActionVariant;

  disabled?: boolean;

  hidden?: boolean;

  dividerAbove?: boolean;

  onClick: (row: T) => void | Promise<void>;
}