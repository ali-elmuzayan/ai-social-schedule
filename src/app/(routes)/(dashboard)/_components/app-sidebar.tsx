"use client"; 
import {Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger, useSidebar } from "@/components/ui/sidebar"; 
import { Calendar, CreditCard, Lightbulb,  Plus, Settings } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";

const mainNavItems = [
    {name: "Ideas", href: '/ideas', icon: Lightbulb},
    {name: 'Schedule', href: '/schedule', icon: Calendar}, 
    { name: 'Billing', href: '/billing', icon: CreditCard},
    { name: 'Settings', href: '/settings', icon: Settings},
]



const AppSidebar = () => {
    const pathName = usePathname(); 
    const { state } = useSidebar();
    const isCollapsed = state === 'collapsed'; 

  return (
    <Sidebar collapsible="icon">
        <SidebarHeader className={cn("p-4", isCollapsed && "p-2")}>
            <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-md bg-sidebar-accent text-sidebar-accent-foreground">
                    <Logo name="Project" hideName={isCollapsed} />
                    <SidebarTrigger className="hidden md:block" />
                </div>
            </div>
            <Button className="mt-4 w-full" size={isCollapsed ? "icon" : "lg"} variant="outline"><Plus className="size-4" /> New Idea</Button>
        </SidebarHeader>


        <SidebarContent className={cn(!isCollapsed && "px-2")}>
            <SidebarGroup>
                <SidebarGroupContent>
                    <SidebarMenu>
                        {mainNavItems.map((item) => (
                            <SidebarMenuItem key={item.name}>
                                <SidebarMenuButton asChild isActive={pathName === item.href} tooltip={item.name}> 
                                    <Link href={item.href}>
                                        <item.icon className="size-4" />
                                       <span className="text-sm">{item.name}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>

        </SidebarContent>
    </Sidebar>
  )
}

export default AppSidebar