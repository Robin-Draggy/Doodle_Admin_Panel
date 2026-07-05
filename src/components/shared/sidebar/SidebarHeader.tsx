import { FiChevronLeft, FiMenu } from "react-icons/fi";

interface SidebarHeaderProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const SidebarHeader = ({
  collapsed,
  onToggle,
}: SidebarHeaderProps) => {
  return (
    <div className="flex h-16 items-center justify-between border-b border-border px-4">
      {!collapsed && (
        <h1 className="truncate text-lg font-semibold text-white dark:text-black">
          Admin Panel
        </h1>
      )}

      <button
        onClick={onToggle}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          transition-colors
          hover:bg-muted
          text-white dark:text-black
        "
      >
        {collapsed ? (
          <FiMenu size={20} />
        ) : (
          <FiChevronLeft size={20} />
        )}
      </button>
    </div>
  );
};