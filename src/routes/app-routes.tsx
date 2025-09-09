import { Suspense } from "react";
import { Navigate, Outlet, Route, Routes } from "react-router";
import { RoutesEnum } from "../models/routes.ts";
import { LayoutRoutes } from "../layouts/lazy-routes.tsx";
import { DashboardRoutes } from "./dashboard-routes.tsx";


export function AppRoutes() {
  return <Suspense fallback={<div>Loading...</div>}>
    <Routes>
      <Route element={<LayoutRoutes.MainLayout><Outlet /></LayoutRoutes.MainLayout>}>
        <Route path={RoutesEnum.DASHBOARD} element={<DashboardRoutes.Dashboard />} />
        <Route path="*" element={<Navigate to={RoutesEnum.DASHBOARD} />} />
      </Route>
    </Routes>
  </Suspense>;
}