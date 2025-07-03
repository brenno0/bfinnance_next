import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-primary shadow-xl transition duration-150 active:scale-95 active:brightness-90 text-white shadow-xs hover:bg-primary/90 cursor-pointer",
        secondary:
          "bg-secondary transition duration-150 active:scale-95 active:brightness-90 text-white shadow-xs hover:bg-secondary cursor-pointer",
        outline:
          "cursor-pointer border transition duration-150 active:scale-95 active:brightness-90  border-primary text-primary shadow-xs hover:border-primary/50 hover:text-primary/90",
        ghost:
          "hover:bg-primary-100 hover:text-primary cursor-pointer active:brightness-95 ",
        link: 
          "font-bold cursor-pointer transition duration-150 active:scale-95 active:brightness-90 text-primary underline-offset-4 hover:underline",
        multiSelector: 
          "cursor-pointer border  border-primary text-primary shadow-xs",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = 'default',
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
