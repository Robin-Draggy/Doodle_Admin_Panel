import { motion } from "framer-motion";

import type { IRoute } from "src/interfaces/route.interface";

import { useSidebar } from "src/context/sidebar.context";
import { SIDEBAR_WIDTH } from "src/utilities/constants";

import { SidebarContent } from "./SidebarContent";

interface DesktopSidebarProps {
  routes: IRoute[];
}

export const DesktopSidebar = ({
  routes,
}: DesktopSidebarProps) => {
  const { collapsed, toggleCollapse } = useSidebar();

  return (
    <motion.aside
      initial={false}
      animate={{
        width: collapsed
          ? SIDEBAR_WIDTH.collapsed
          : SIDEBAR_WIDTH.expanded,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
        hidden
        lg:flex
        h-[96vh]
        flex-col
        shrink-0
        rounded-xl
        border-r
        border-border
        bg-primary
      "
    >
      <SidebarContent
        routes={routes}
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
      />
    </motion.aside>
  );
};