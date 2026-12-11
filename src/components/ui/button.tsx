import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md buttons: rectangular (0px), 48px tall, 14px / 700 / 0.5px tracking.
 * primary = blue, secondary = white + hairline-strong border, on-dark = transparent + white border,
 * link = UPPERCASE letter-spaced text link.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-xs whitespace-nowrap rounded-none text-button font-bold transition-colors disabled:pointer-events-none disabled:bg-primary-disabled disabled:text-muted disabled:border-transparent [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "btn-sweep bg-primary text-white [--sweep:#0653b6] active:bg-primary-active",
        secondary: "btn-sweep border border-hairline-strong bg-canvas text-ink [--sweep:#262626] hover:border-ink hover:text-white",
        "on-dark": "btn-sweep border border-on-dark bg-transparent text-on-dark [--sweep:#ffffff] hover:text-ink",
        dark: "btn-sweep bg-ink text-white [--sweep:#1c69d4]",
        ghost: "bg-transparent text-ink hover:bg-surface-soft",
        danger: "bg-error text-white hover:opacity-90",
        link: "h-auto px-0 text-label uppercase text-ink hover:text-primary",
      },
      size: {
        default: "h-12 px-xl",
        sm: "h-10 px-md",
        lg: "h-14 px-xl",
        icon: "h-12 w-12 p-0",
        "icon-sm": "h-10 w-10 p-0",
      },
    },
    // Text links keep a 44px tap area but no box padding, so they align with surrounding content.
    compoundVariants: [{ variant: "link", className: "h-11 px-0" }],
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size }), className)} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
