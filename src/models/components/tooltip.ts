import { ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip"

export interface ITooltipComponentProps {
    message:string;
    children:ReactNode;
    type?: 'primary' | 'error'
}

export interface ITooltipContentProps extends React.ComponentProps<typeof TooltipPrimitive.Content> {
    arrowStyle:string;
}