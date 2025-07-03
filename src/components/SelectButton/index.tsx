import { useState } from "react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command"
import { Check, ChevronsUpDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { ISelectButtonProps } from "@/models/components/selectButton"
import { Separator } from "../ui/separator"

export const SelectButton = ({ options, buttonLabel, Icon, onSelect }:ISelectButtonProps) => {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="default"
          aria-expanded={open}
          className="h-10 justify-between"
        >
            {Icon}
            {buttonLabel}
          {selected && options.find((option) => option.value === selected)?.label}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Buscar..." />
          <CommandEmpty>Nenhuma opção encontrada.</CommandEmpty>
          <CommandGroup >
            {options.map((option) => (
              <CommandItem
               className="cursor-pointer"
                key={option.value}
                value={option.value}
                onSelect={(currentValue) => {
                  setSelected(currentValue === selected ? null : currentValue)
                  onSelect(currentValue === selected ? null : currentValue)
                  setOpen(false)
                }}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selected === option.value ? "opacity-100" : "opacity-0"
                  )}
                />
                {option.label}
              </CommandItem>
            ))}
          </CommandGroup>
        <CommandSeparator />
        <CommandGroup>
        <div className="flex items-center justify-between">
            {selected && (
            <>
                <CommandItem
                onSelect={() => {
                  setSelected(null);
                  onSelect(null);
                }
              }
                className="flex-1 justify-center cursor-pointer"
                >
                Limpar
                </CommandItem>
                <Separator
                orientation="vertical"
                className="flex min-h-6 h-full"
                />
            </>
            )}
            <CommandItem
            onSelect={() => setOpen(false)}
            className="flex-1 justify-center cursor-pointer max-w-full"
            >
            Fechar
            </CommandItem>
        </div>
        </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
