import { Outlet } from "react-router";
import { DashboardNavbar } from "src/components/shared/navbar/DashboardNavbar";
import { Sidebar } from "src/components/shared/sidebar/Sidebar";
import { SidebarProvider } from "src/context/sidebar.context";
import { dashboardRoutes } from "src/routes/dashboard.routes";

export const DashboardLayout = () => {
  return (
    <SidebarProvider>
      <div className="flex h-screen overflow-hidden bg-[#F1F1F1] dark:bg-[#1d1d1d] gap-2 p-2">
        {/* Sidebar */}
        <div className="h-full flex-shrink-0">
          <Sidebar routes={dashboardRoutes} />
        </div>

        {/* Main content area */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 h-full">
          {/* Navbar */}
          <div className="flex-shrink-0">
            <DashboardNavbar />
          </div>

          {/* Main content - with red background */}
          <main className="flex-1 overflow-y-auto bg-primary rounded-xl p-4 scrollbar-hide">
            <div className="h-full rounded-lg overflow-hidden">
              <div className="h-full overflow-y-auto scrollbar-hide">
                <Outlet />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};