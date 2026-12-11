import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root ref={ref} className={cn("mb-xs block text-caption font-bold uppercase text-ink", className)} {...props} />
));
Label.displayName = "Label";

/** Label + control + hint/error, consistent across every form. */
export function Field({
  label,
  htmlFor,
  required,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={htmlFor}>
        {label}
        {required && <span className="text-error"> *</span>}
      </Label>
      {children}
      {error ? (
        <p role="alert" className="mt-xxs text-caption text-error">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-xxs text-caption text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
