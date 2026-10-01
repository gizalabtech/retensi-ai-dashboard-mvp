import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "./app-sidebar";
import { StoreHydrator } from "./store-hydrator";
import { Topbar } from "./topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
    <SidebarProvider>
      <StoreHydrator />
      <AppSidebar />
      <SidebarInset>
        <Topbar />
        <main className="mx-auto w-full max-w-7xl flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
    </TooltipProvider>
  );
}
