import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

type Tone = "green" | "purple" | "warn" | "err";
const tones: Record<Tone, string> = { green: "bg-green", purple: "bg-purple", warn: "bg-gold", err: "bg-err" };

const Progress = React.forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & { tone?: Tone }>(
  ({ className, value, tone = "green", ...props }, ref) => (
    <ProgressPrimitive.Root ref={ref} value={value} className={cn("relative h-2 w-full overflow-hidden rounded-full bg-[#E4ECE7]", className)} {...props}>
      <ProgressPrimitive.Indicator className={cn("h-full rounded-full transition-all", tones[tone])} style={{ width: `${Math.max(0, Math.min(100, value || 0))}%` }} />
    </ProgressPrimitive.Root>
  ),
);
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };
