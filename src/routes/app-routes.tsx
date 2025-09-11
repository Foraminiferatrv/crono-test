import { Suspense } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import { RoutesEnum } from "../models/routes.ts";
import { LayoutRoutes } from "../layouts/lazy-routes.tsx";
import { DashboardRoutes } from "./dashboard-routes.tsx";
import { BlockLoader } from "../shared/components/ui/loaders/block-loader.tsx";


export function AppRoutes() {
  return <Suspense fallback={<BlockLoader />}>
    <Routes>
      <Route element={<LayoutRoutes.MainLayout><Outlet /></LayoutRoutes.MainLayout>}>
        <Route path={RoutesEnum.HOME} element={<Navigate to={RoutesEnum.DASHBOARD} />} />

        <Route path={RoutesEnum.DASHBOARD} element={<DashboardRoutes.Dashboard />} />
        <Route path="*" element={<>404 Page not found</>} />
      </Route>
    </Routes>
  </Suspense>;
}