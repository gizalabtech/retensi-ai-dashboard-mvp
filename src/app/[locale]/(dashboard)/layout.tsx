export default function DashboardLayout({
  children,
}: LayoutProps<"/[locale]">) {
  // Shell (sidebar, topbar, workspace switcher) dibangun di Fase 1.
  return <main className="mx-auto w-full max-w-6xl flex-1 p-6">{children}</main>;
}
