import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "./app-sidebar";
import { StoreHydrator } from "./store-hydrator";
import { Topbar } from "./topbar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
    {/* Tinggi dikunci ke layar: yang di-scroll hanya isi panel kanan, jadi sudut membulat dan jarak 4px tetap terlihat. */}
    <SidebarProvider
      className="h-svh bg-sidebar"
      style={{ "--sidebar-width-icon": "4.5rem" } as React.CSSProperties}
    >
      <StoreHydrator />
      <AppSidebar />
      {/* Panel kanan: kartu putih berbingkai dengan jarak 4px dari tepi, di atas latar sidebar. */}
      <SidebarInset className="min-h-0 overflow-hidden md:m-1 md:ml-0 md:rounded-xl md:border">
        <Topbar />
        <div className="min-h-0 flex-1 overflow-x-clip overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl p-6">{children}</div>
        </div>
      </SidebarInset>
    </SidebarProvider>
    </TooltipProvider>
  );
}
