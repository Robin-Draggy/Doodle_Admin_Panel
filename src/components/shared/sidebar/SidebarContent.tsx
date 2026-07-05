import type { IRoute } from "src/interfaces/route.interface";

import { SidebarHeader } from "./SidebarHeader";
import { SidebarNavigation } from "./SidebarNavigation";
import { SidebarFooter } from "./SidebarFooter";

interface SidebarContentProps {
  routes: IRoute[];
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const SidebarContent = ({
  routes,
  collapsed,
  onToggleCollapse,
}: SidebarContentProps) => {
  return (
    <>
      <SidebarHeader
        collapsed={collapsed}
        onToggle={onToggleCollapse}
      />

      <SidebarNavigation
        routes={routes}
        collapsed={collapsed}
      />

      <SidebarFooter
        collapsed={collapsed}
      />
    </>
  );
};