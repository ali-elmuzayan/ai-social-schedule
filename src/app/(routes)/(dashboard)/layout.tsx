import {SidebarInset, SidebarProvider, SidebarTrigger} from "@/components/ui/sidebar"


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <SidebarInset className="bg-sidebar! border-none">
        <SidebarTrigger />
        <div className="m-1 px-4 rounded-lg border border-border dark:border-(#e0e1e11a) shadow-xs bg-background h-full">
        <main className="py-2 px-3">
          {children}
        </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}