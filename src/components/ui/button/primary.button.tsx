import React from "react";

interface Props {
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  outline?: boolean;
  shape?: "circle" | "round";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

export const PrimaryButton: React.FC<Props> = ({
  children,
  disabled = false,
  className = "",
  outline = false,
  shape = "round",
  type = "button",
  onClick = () => {},
}): React.JSX.Element => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`transition-all duration-300 cursor-pointer font-medium text-sm px-6 py-3 border border-primary disabled:cursor-not-allowed 
        ${shape === "circle" ? "rounded-full" : "rounded-xl"} 
        ${
          outline
            ? "text-primary hover:bg-primary hover:text-white"
            : "bg-primary text-white hover:bg-primary/90"
        } 
        ${className}`}
    >
      {children}
    </button>
  );
};
