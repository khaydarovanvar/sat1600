import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/utils";

const RadioGroup = React.forwardRef<React.ElementRef<typeof RadioGroupPrimitive.Root>, React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>>(
  ({ className, ...props }, ref) => <RadioGroupPrimitive.Root className={cn("grid gap-2", className)} {...props} ref={ref} />,
);
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

/** A whole-card radio option. Children render inside the card. */
const RadioCard = React.forwardRef<React.ElementRef<typeof RadioGroupPrimitive.Item>, React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>>(
  ({ className, children, ...props }, ref) => (
    <RadioGroupPrimitive.Item ref={ref}
      className={cn("flex w-full min-w-0 items-center gap-3 rounded-xl border-[1.5px] border-line bg-surface p-3.5 text-left transition-colors hover:border-green/60 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-green-soft/40 disabled:cursor-not-allowed disabled:opacity-60 data-[state=checked]:border-green data-[state=checked]:bg-mint", className)}
      {...props}>
      {children}
    </RadioGroupPrimitive.Item>
  ),
);
RadioCard.displayName = "RadioCard";

export { RadioGroup, RadioCard };
