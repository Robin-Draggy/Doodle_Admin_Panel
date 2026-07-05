import type { FC, JSX } from "react";
import { Fragment } from "react";
import { Outlet } from "react-router-dom";
import { DashboardNavbar } from "src/components/shared/DashboardNavbar";

export const DashboardLayout: FC = (): JSX.Element => {
  return (
    <Fragment>
      <DashboardNavbar />
      <Outlet />
    </Fragment>
  );
};
