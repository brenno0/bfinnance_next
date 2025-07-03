"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { VariantProps } from "class-variance-authority"
import { ptBR } from 'date-fns/locale/pt-BR';

export function DatePicker({ label, variant = 'default', onDateSelect, ...props }: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { label:string, onDateSelect:(e:Date | undefined  ) => any }) {
  const [date, setDate] = React.useState<Date>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={variant}
          className={cn(
            "w-[280px] justify-start text-left font-normal",
            !date && "text-muted-foreground"
          )}
          {...props}
        >
          <CalendarIcon />
          {date ? format(date, "PPP", { locale:ptBR }) : <span className="white" >{label}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(e) => {setDate(e); onDateSelect(e)}}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
