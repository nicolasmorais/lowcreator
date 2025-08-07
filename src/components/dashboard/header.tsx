
'use client'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LogOut, Settings, Menu } from 'lucide-react'
import { logout } from "@/app/actions"
import { useSidebar } from "@/components/ui/sidebar"

export function DashboardHeader() {
  const { toggleSidebar, isMobile } = useSidebar();

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 md:px-8 sticky top-0 z-10 md:w-[calc(100vw-var(--sidebar-width))] group-data-[collapsible=icon]:md:w-[calc(100vw-var(--sidebar-width-icon))] transition-[width] duration-200 ease-linear">
      <div className="flex items-center gap-4">
        {isMobile && (
          <Button variant="outline" size="icon" onClick={toggleSidebar}>
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        )}
        <h1 className="text-xl font-semibold font-headline hidden md:block">Dashboard</h1>
      </div>

      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <AvatarImage src="https://placehold.co/100x100.png" alt="User" data-ai-hint="user avatar" />
                <AvatarFallback>IT</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Criador</p>
                <p className="text-xs leading-none text-muted-foreground">
                  Infoproduto Turbo
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Configurações</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <form action={logout}>
                <DropdownMenuItem asChild>
                    <button type="submit" className="w-full">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Sair</span>
                    </button>
                </DropdownMenuItem>
            </form>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
