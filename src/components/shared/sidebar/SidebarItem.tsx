import { NavLink } from "react-router";

import type { IRoute } from "src/interfaces/route.interface";

interface SidebarItemProps {
  route: IRoute;
  collapsed: boolean;
}

export const SidebarItem = ({
  route,
  collapsed,
}: SidebarItemProps) => {
  const Icon = route.meta.icon;

  return (
    <NavLink
      to={route.path}
      end
      className={({ isActive }) =>
        `
        flex
        items-center
        gap-3
        rounded-xl
        px-3
        py-3
        text-sm
        font-medium
        transition-all
        duration-200
        hover:bg-white/30 text-white dark:text-black

        ${
          isActive
            ? "bg-white/30 "
            : "text-text-secondary hover:bg-muted hover:text-text-primary"
        }

        ${collapsed ? "justify-center" : ""}
      `
      }
    >
      {Icon && (
        <Icon
          size={20}
          className="shrink-0"
        />
      )}

      {!collapsed && (
        <span className="truncate">
          {route.meta.title}
        </span>
      )}
    </NavLink>
  );
};