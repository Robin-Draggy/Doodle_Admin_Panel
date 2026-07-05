import { Outlet } from "react-router";
import { DashboardNavbar } from "src/components/shared/DashboardNavbar";
import { Sidebar } from "src/components/shared/sidebar/Sidebar";
import { SidebarProvider } from "src/context/sidebar.context";
import { dashboardRoutes } from "src/routes/dashboard.routes";


export const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden bg-[#F1F1F1] items-start gap-4 p-4">
        <Sidebar routes={dashboardRoutes} />

        <div className="flex min-w-0 flex-1 flex-col gap-4 w-full">
          <DashboardNavbar />

          <main
            className="
              flex-1
              overflow-y-auto
              bg-primary
              rounded-xl
              p-4
            "
          >
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};