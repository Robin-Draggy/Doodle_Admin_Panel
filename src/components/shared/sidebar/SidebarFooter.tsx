import { FiLogOut, FiSettings, FiUser } from "react-icons/fi";
import { NavLink } from "react-router";

interface SidebarFooterProps {
  collapsed: boolean;
}

export const SidebarFooter = ({
  collapsed,
}: SidebarFooterProps) => {
  return (
    <footer className="border-t border-border p-3">
      <div className="space-y-2">
        {/* User */}
        <div
          className={`
            flex items-center rounded-xl px-3 py-2
            ${collapsed ? "justify-center" : "gap-3"}
          `}
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            <FiUser size={18} />
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-text-primary">
                Robin
              </p>

              <p className="truncate text-xs text-text-secondary">
                Administrator
              </p>
            </div>
          )}
        </div>

        {/* Settings */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `
              flex items-center rounded-xl px-3 py-3 text-sm font-medium transition-colors
              ${
                isActive
                  ? "bg-primary text-white"
                  : "text-text-secondary hover:bg-muted hover:text-text-primary"
              }
              ${collapsed ? "justify-center" : "gap-3"}
            `
          }
        >
          <FiSettings size={20} />

          {!collapsed && <span>Settings</span>}
        </NavLink>

        {/* Logout */}
        <button
          className={`
            flex w-full items-center rounded-xl px-3 py-3 text-sm font-medium
            text-red-500 transition-colors
            hover:bg-red-50 hover:text-red-600
            dark:hover:bg-red-950/30
            ${collapsed ? "justify-center" : "gap-3"}
          `}
        >
          <FiLogOut size={20} />

          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </footer>
  );
};