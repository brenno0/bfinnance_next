import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"
import { ITooltipComponentProps } from "@/models/components/tooltip"

export const TooltipComponent = ({ message, children, type = 'primary' }: ITooltipComponentProps) => {
    const styleBasedOnType = type === 'primary' ? 'bg-primary' : 'bg-rose-600'
    const arrowStyle = type === 'primary' ? 'bg-primary fill-primary' : 'bg-rose-600 fill-rose-600'
    return (
    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                {children}
            </TooltipTrigger>
            <TooltipContent arrowStyle={arrowStyle} className={styleBasedOnType}>
                {message}
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
    )
}