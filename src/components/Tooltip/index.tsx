import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import { ITooltipComponentProps } from "@/models/components/tooltip"

export const TooltipComponent = ({ message, children }: ITooltipComponentProps) => {
    return (
    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                {children}
            </TooltipTrigger>
            <TooltipContent>
                {message}
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
    )
}