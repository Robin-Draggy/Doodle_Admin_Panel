import {
  createContext,
  useContext,
  useMemo,
  useState,
  type FC,
  type ReactNode,
} from "react";

interface SidebarContextType {
  collapsed: boolean;
  mobileOpen: boolean;

  toggleCollapse: () => void;
  toggleMobile: () => void;

  openMobile: () => void;
  closeMobile: () => void;
}

const SidebarContext = createContext<SidebarContextType | null>(null);

interface SidebarProviderProps {
  children: ReactNode;
}

export const SidebarProvider: FC<SidebarProviderProps> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const value = useMemo(
    () => ({
      collapsed,
      mobileOpen,

      toggleCollapse: () => {
        setCollapsed((prev) => !prev);
      },

      toggleMobile: () => {
        setMobileOpen((prev) => !prev);
      },

      openMobile: () => {
        setMobileOpen(true);
      },

      closeMobile: () => {
        setMobileOpen(false);
      },
    }),
    [collapsed, mobileOpen]
  );

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useSidebar = () => {
  const context = useContext(SidebarContext);

  if (!context) {
    throw new Error(
      "useSidebar must be used inside SidebarProvider."
    );
  }

  return context;
};