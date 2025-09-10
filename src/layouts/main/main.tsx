import type { ReactNode } from "react";

import { Sidebar } from "modules/sidebar/sidebar.tsx";


export function MainLayout({ children }: { children: ReactNode }) {


  return <div className={"flex h-full w-full"}>
    <Sidebar />

    <main className={"w-full overflow-auto"}>
      {children}
    </main>
  </div>;
}