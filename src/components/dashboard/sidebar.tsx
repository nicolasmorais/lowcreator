
'use client'

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter
} from '@/components/ui/sidebar';
import { LayoutGrid, Lightbulb, BookOpen, FileCode, Video, Terminal, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { logout } from '@/app/actions';

const menuItems = [
  { href: '/dashboard/ferramentas-ia', label: 'Ferramentas de IA', icon: LayoutGrid },
  { href: '/dashboard/ideias', label: 'Notas de Ideias', icon: Lightbulb },
  { href: '/dashboard/ebook', label: 'Gerador de Ebooks', icon: BookOpen },
  { href: '/dashboard/prompts', label: 'Notas de Prompts', icon: FileCode },
  { href: '/dashboard/videos', label: 'Galeria de Vídeos', icon: Video },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="hidden md:flex md:flex-col" variant="sidebar" collapsible="icon">
      <SidebarHeader className="p-4">
        <Link href="/dashboard" className="flex items-center gap-2">
           <div className="bg-primary text-primary-foreground p-2 rounded-lg">
             <Terminal className="h-6 w-6" />
           </div>
           <span className="font-headline text-xl font-semibold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            Infoproduto Turbo
           </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-1 p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.label, side: "right", align: "center" }}
                  className="justify-start"
                  asChild
                >
                  <>
                    <item.icon className="h-5 w-5" />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className='p-2'>
        <form action={logout} className="w-full">
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
                <LogOut className="mr-2 h-5 w-5" />
                <span className="group-data-[collasonic=icon]:hidden">Sair</span>
            </Button>
        </form>
      </SidebarFooter>
    </Sidebar>
  );
}
