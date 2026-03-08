"use client";

import type { ReactNode } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <section>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex border-b h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
            <div className="flex justify-between w-full items-center gap-2 px-4">
              <SidebarTrigger className="-ml-1" />
              <ThemeToggle />
            </div>
          </header>
          <main className="flex min-h-0 flex-1 flex-col p-4 md:p-6">{children}</main>
          <footer></footer>
        </SidebarInset>
      </SidebarProvider>
    </section>
  );
}
