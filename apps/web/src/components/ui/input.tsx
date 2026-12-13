import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, type, ...props }, ref) => (
  <input
    type={type}
    ref={ref}
    className={cn(
      "flex h-11 w-full min-w-0 rounded-xl border border-input bg-surface px-3.5 text-[15px] placeholder:text-ink-2/70 focus-visible:border-green focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-green-soft/30 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-err",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
