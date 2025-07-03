import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { ReactNode } from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

export interface ITabs {
  description: string;
  id: number | string;
  content: ReactNode;
}

export interface IOutlineTabsProps extends React.ComponentProps<typeof TabsPrimitive.Root> {
  tabs: ITabs[];
  onTabChange: (tab: ITabs) => void;
  defaultValue?: string;
  orientation?:"vertical" | "horizontal"
}

export const OutlineTabs = ({ tabs, onTabChange, defaultValue, orientation = "horizontal", ...props }: IOutlineTabsProps) => {
  const defaultTabValue = defaultValue || `tab-${tabs[0]?.id}`;

  return (
    <Tabs orientation={orientation} defaultValue={defaultTabValue} className="items-center" {...props}>
      <TabsList className="h-auto rounded-none border-b bg-transparent p-0 w-full flex justify-center">
        {tabs.map((tab) => (
          <TabsTrigger
            onClick={() => onTabChange(tab)}
            key={`tab-${tab.id}`}
            value={`tab-${tab.id}`}
            className="data-[state=active]:after:bg-primary data-[state=active]:text-primary relative rounded-none py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 data-[state=active]:bg-transparent data-[state=active]:shadow-none cursor-pointer"
          >
            {tab.description}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent className="w-full" key={`content-${tab.id}`} value={`tab-${tab.id}`}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  )
}
