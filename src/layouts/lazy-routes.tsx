import { lazy } from "react";

export const LayoutRoutes = {
  MainLayout: lazy(() =>
    import("layouts/main/main.tsx").then(({ MainLayout }) => ({
      default: MainLayout,
    })),
  ),
};
