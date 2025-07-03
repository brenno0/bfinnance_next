"use client"

import {
  type LucideIcon
} from "lucide-react"

interface IItems {
  name: string
  url: string
  icon: LucideIcon,
  isDroppable?: boolean,
  items: {
    title: string
    url: string
  }[]
}


interface INavItemsProps {
  readonly items:IItems[]
}

import {
  SidebarGroup, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem
} from "@/components/ui/sidebar"
import { NavMain } from "./nav-main"

export function NavItems({ items }: INavItemsProps) {
  const filteredItems = items.filter(item => item.isDroppable)
  return (
    <SidebarGroup>
      <SidebarMenu>
        <NavMain items={filteredItems} />
        {items.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton
              tooltip={{
                children: item.name,
                hidden: false,
              }}
              className="px-2.5 md:px-2 group-data-[collapsible=icon]:justify-center"
            >
              <a href={item.url} className="flex gap-2 items-center">
                <item.icon color="#45877b" size={24} />
                <span className="text-primary font-semibold group-data-[collapsible=icon]:hidden">{item.name}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
        <SidebarMenuItem>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  )
}
