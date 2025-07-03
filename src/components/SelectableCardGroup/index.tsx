import * as React from "react"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import { Badge } from "../ui/badge"

type Option = {
  value: string
  title: string
  description?: string
  highlightedField:string;
  icon?: React.ReactNode
}

interface SelectableCardGroupProps {
  options: Option[]
  selected: string
  onChange: (value: string) => void
}

export function SelectableCardGroup({
  options,
  selected,
  onChange,
}: Readonly<SelectableCardGroupProps>) {
  return (
    <RadioGroup
      value={selected}
      onValueChange={onChange}
      className="flex flex-wrap gap-4"
    >
      {options.map((option) => (
          <label
            key={option.value}
            htmlFor={option.value}
            className={cn(
              "w-full border-primary hover:border-primary/50 h-[100px] flex flex-col items-center justify-center rounded-2xl border p-4 shadow-md transition-all cursor-pointer text-center",
              selected === option.value
                ? "border-primary bg-primary/10"
                : "border-primary hover:border-primary/50"
            )}
          >
            <RadioGroupItem
              value={option.value}
              id={option.value}
              className="sr-only"
            />
            {option.icon && <div className="mb-4 text-4xl">{option.icon}</div>}
            <h3 className="text-lg font-bold text-left text-primary w-full">{option.title}</h3>
            {option.description && (
              <p className="text-[12px] text-left w-full text-muted-foreground mt-2">
                {option.description}
              </p>
            )}
            <div className="flex w-full mt-2">
              {option.highlightedField && (
                <Badge className="w-1/4 h-5" >
                  {option.highlightedField}
                </Badge>
              )}
            </div>
            {}
          </label>
      ))}
    </RadioGroup>
  )
}
