import { lazy } from "react";

export const DashboardRoutes = {
  Dashboard: lazy(() =>
    import("pages/dashboard/dashboard.tsx").then(({ Dashboard }) => ({
      default: Dashboard,
    })),
  ),
};