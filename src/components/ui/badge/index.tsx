import React from "react";

type BadgeType = "success" | "danger" | "info" | "default";

interface BadgeProps {
  type: BadgeType;
  text: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ type, text, className = "" }) => {
  const typeColors: Record<BadgeType, string> = {
    success: "bg-green-500",
    danger: "bg-red-500",
    info: "bg-blue-500",
    default: "bg-primary",
  };

  return (
    <div
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-black ${typeColors[type]} ${className}`}
    >
      <p className="text-xs font-normal">{text}</p>
    </div>
  );
};
