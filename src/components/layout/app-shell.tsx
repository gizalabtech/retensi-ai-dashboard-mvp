import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "./app-sidebar";
import { MobileBar } from "./mobile-bar";
import { StoreHydrator } from "./store-hydrator";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      {/* Tinggi dikunci ke layar: yang di-scroll hanya panel konten, sidebar tetap. */}
      <SidebarProvider className="h-svh" style={{ "--sidebar-width": "15.75rem" } as React.CSSProperties}>
        <StoreHydrator />
        <AppSidebar />
        <SidebarInset className="min-h-0 overflow-hidden bg-canvas">
          <MobileBar />
          <div className="min-h-0 flex-1 overflow-x-clip overflow-y-auto">
            <div className="mx-auto w-full max-w-7xl p-4 md:p-8">{children}</div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
