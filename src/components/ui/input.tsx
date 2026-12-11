import * as React from "react";
import { cn } from "@/lib/utils";

/** DESIGN.md text-input: 48px, 0px radius, hairline border → ink on focus. */
const fieldBase =
  "w-full rounded-none border border-hairline-strong bg-canvas px-md text-body-md font-light text-ink placeholder:text-muted-soft focus:border-ink focus:outline-none focus-visible:outline-none disabled:bg-surface-soft disabled:text-muted aria-[invalid=true]:border-error";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type = "text", ...props }, ref) => (
    <input ref={ref} type={type} className={cn(fieldBase, "h-12", className)} {...props} />
  ),
);
Input.displayName = "Input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(fieldBase, "min-h-[112px] py-sm", className)} {...props} />
  ),
);
Textarea.displayName = "Textarea";

/** Native select styled as a text-input; reliable on every phone. */
const NativeSelect = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        fieldBase,
        "h-12 appearance-none bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-xl",
        "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23262626' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  ),
);
NativeSelect.displayName = "NativeSelect";

export { Input, Textarea, NativeSelect };
