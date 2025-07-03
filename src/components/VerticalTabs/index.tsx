import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { ReactNode } from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { LucideIcon } from "lucide-react";

export interface ITabs {
  description: string;
  icon: LucideIcon,
  id: number | string;
  content: ReactNode;
}

export interface IOutlineTabsProps extends React.ComponentProps<typeof TabsPrimitive.Root> {
  tabs: ITabs[];
  onTabChange: (tab: ITabs) => void;
  defaultValue?: string;
  verticalPosition?: "items-start" | "items-center" | "items-end"
}

export default function VerticalTabs({ tabs, defaultValue, onTabChange, verticalPosition = "items-start" }:Readonly<IOutlineTabsProps>) {
  const defaultTabValue = defaultValue ?? `tab-${tabs[0]?.id}`;

  return (
    <Tabs
      orientation="vertical"
      className={`w-full flex-row ${verticalPosition} mt-22`}
      defaultValue={defaultTabValue}
      
      >
      <TabsList  className="flex-col rounded-none border-l bg-transparent p-0">
        {tabs.map(tab => (
          <TabsTrigger
          key={tab.id}
          value={`tab-${tab.id}`}
          onClick={() => onTabChange(tab)}
          className="cursor-pointer h-9  gap-2 text-base font-bold text-base-400 data-[state=active]:after:bg-primary relative w-full justify-start rounded-none after:absolute after:inset-y-0 after:end-0 after:w-1 data-[state=active]:bg-primary-50 data-[state=active]:shadow-none"
          >
            <tab.icon   color="#45877b" />
            {tab.description}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="grow rounded-md border text-start">
        {tabs.map((tab) => (
          <TabsContent className="w-full" key={`content-${tab.id}`} value={`tab-${tab.id}`}>
            {tab.content}
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}
