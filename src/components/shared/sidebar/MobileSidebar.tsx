import { AnimatePresence, motion } from "framer-motion";

import type { IRoute } from "src/interfaces/route.interface";

import { useSidebar } from "src/context/sidebar.context";

import { SidebarContent } from "./SidebarContent";

interface MobileSidebarProps {
  routes: IRoute[];
}

export const MobileSidebar = ({
  routes,
}: MobileSidebarProps) => {
  const {
    mobileOpen,
    closeMobile,
  } = useSidebar();

  return (
    <AnimatePresence mode="wait">
      {mobileOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            onClick={closeMobile}
            className="
              fixed
              inset-0
              z-40
              bg-black
              lg:hidden
            "
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 32,
            }}
            className="
              fixed
              left-0
              top-0
              z-50
              flex
              h-screen
              w-72
              flex-col
              bg-primary
              shadow-2xl
              lg:hidden
            "
          >
            <SidebarContent
              routes={routes}
              collapsed={false}
              onToggleCollapse={closeMobile}
            />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}