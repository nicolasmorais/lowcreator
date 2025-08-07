
import type { ReactNode } from 'react';
import { DashboardSidebar } from '@/components/dashboard/sidebar';
import { DashboardHeader } from '@/components/dashboard/header';
import { SidebarProvider } from '@/components/ui/sidebar';
import { ToolsProvider } from '@/contexts/ToolsContext';


export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <ToolsProvider>
        <div className="flex min-h-screen">
            <DashboardSidebar />
            <main className="flex-1 flex flex-col group/main">
              <DashboardHeader />
              <div className="flex-1 p-4 md:p-8 lg:p-10 overflow-auto">
                {children}
              </div>
            </main>
        </div>
      </ToolsProvider>
    </SidebarProvider>
  );
}
