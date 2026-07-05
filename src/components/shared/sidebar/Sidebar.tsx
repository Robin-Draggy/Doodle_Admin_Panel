import type { IRoute } from "src/interfaces/route.interface";

import { DesktopSidebar } from "./DesktopSidebar";
import { MobileSidebar } from "./MobileSidebar";

interface SidebarProps {
  routes: IRoute[];
}

export const Sidebar = ({ routes }: SidebarProps) => {
  return (
    <>
      <DesktopSidebar routes={routes} />
      <MobileSidebar routes={routes} />
    </>
  );
};