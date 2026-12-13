import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn("flex min-h-[96px] w-full rounded-xl border border-input bg-surface px-3.5 py-2.5 text-[15px] placeholder:text-ink-2/70 focus-visible:border-green focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-green-soft/30", className)}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
