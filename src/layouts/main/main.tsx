import type { ReactNode } from "react";

import { Sidebar } from "modules/sidebar/sidebar.tsx";


export function MainLayout({ children }: { children: ReactNode }) {


  return <div className={"flex height-screen width-screen"}>
    <Sidebar />

    <main>{children}</main>
  </div>;
}