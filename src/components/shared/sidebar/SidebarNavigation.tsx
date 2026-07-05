import type { IRoute } from "src/interfaces/route.interface";
import { SidebarItem } from "./SidebarItem";


interface SidebarNavigationProps {
  routes: IRoute[];
  collapsed: boolean;
}

export const SidebarNavigation = ({
  routes,
  collapsed,
}: SidebarNavigationProps) => {
  const sidebarRoutes = routes
    .filter((route) => route.meta.sidebar)
    .sort((a, b) => (a.meta.order ?? 999) - (b.meta.order ?? 999));

  return (
    <nav className="flex-1 overflow-y-auto px-3 py-4">
      <div className="space-y-1">
        {sidebarRoutes.map((route) => (
          <SidebarItem
            key={route.path}
            route={route}
            collapsed={collapsed}
          />
        ))}
      </div>
    </nav>
  );
};