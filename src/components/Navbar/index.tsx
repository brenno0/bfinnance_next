/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroupLabel, 
  SidebarMenuButton,
  SidebarRail,
  SidebarSeparator
} from "@/components/ui/sidebar"
import { NavUser } from "./nav-user"
import { NavItems } from "./nav-items"
import { IAppSideBarProps } from "@/models/components/NavBar"
import { categories } from "@/constants/components/navBarCategories"

export function AppSidebar({ user , ...props}:Readonly<IAppSideBarProps>) {
  return (
    <Sidebar 
      collapsible="icon" 
      className="fixed left-0 top-0 h-screen"
      {...props}
    >
      <SidebarContent>
        <p className="text-primary text-2xl text-center font-bold my-10 group-data-[collapsible=icon]:hidden">Psicomatch</p>
        <div className="hidden group-data-[collapsible=icon]:flex justify-center items-center mt-5 mb-10">
            <SidebarMenuButton
            tooltip={{
              children: 'Psycomatch - Tecnologia e saúde mental em um só lugar',
              hidden: false,
            }}
            className="w-8 h-8 text-primary hover:text-primary font-bold flex items-center justify-center text-lg px-2.5 md:px-2 group-data-[collapsible=icon]:justify-center"
            >
              P
            </SidebarMenuButton>
        </div>
        {categories.map((category, index) => (
            <div key={index}>
              <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">{category.name}</SidebarGroupLabel>
              <NavItems items={category.items as any} />
              {!categories.lastIndexOf(category) && <SidebarSeparator className="my-4 group-data-[collapsible=icon]:hidden" />}
            </div>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
