import type { FC, JSX, ReactNode } from "react";

interface Props {
  children: ReactNode;
  disabled?: boolean;
  className?: string;
  outline?: boolean;
  shape?: "circle" | "round";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

export const SecondaryButton: FC<Props> = ({
  children,
  disabled = false,
  className = "",
  type = "button",
  shape = "round",
  outline = false,
  onClick = () => {},
}): JSX.Element => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`transition-all duration-300 cursor-pointer font-medium text-sm px-6 py-3 border border-secondary disabled:opacity-50 disabled:cursor-not-allowed ${
        shape === "circle" ? "rounded-full" : "rounded-xl"
      } ${
        outline
          ? "text-secondary dark:text-white hover:bg-secondary dark:hover:bg-white hover:text-white dark:hover:text-black dark:border-white"
          : "bg-secondary hover:opacity-90 text-white hover:bg-secondary"
      } ${className}`}
    >
      {children}
    </button>
  );
};
