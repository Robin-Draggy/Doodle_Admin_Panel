import type { FC, JSX } from "react";

export const DashboardNavbar: FC = (): JSX.Element => {
  return (
    <div className="flex items-center justify-between px-3 py-2 bg-primary">
      <h1>Doodle</h1>
      <div>
        <button className="px-3 py-2 rounded-lg bg-amber-400">sign in </button>
      </div>
    </div>
  );
};
