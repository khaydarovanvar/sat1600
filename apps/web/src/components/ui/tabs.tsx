import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

const Tabs = TabsPrimitive.Root;

/** Pill-style tab list (segmented control), as in the SAT1600 mockups. */
const TabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.List ref={ref} className={cn("inline-flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-xl border border-line bg-surface p-1", className)} {...props} />
  ),
);
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Trigger ref={ref}
      className={cn("inline-flex h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-semibold text-ink transition-colors hover:bg-mint data-[state=active]:bg-green data-[state=active]:text-white [&_svg]:size-4", className)}
      {...props} />
  ),
);
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

/** Underlined tabs used inside cards. */
const UTabsList = React.forwardRef<React.ElementRef<typeof TabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.List ref={ref} className={cn("flex max-w-full shrink-0 gap-1 overflow-x-auto border-b border-line", className)} {...props} />
  ),
);
UTabsList.displayName = "UTabsList";
const UTabsTrigger = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>>(
  ({ className, ...props }, ref) => (
    <TabsPrimitive.Trigger ref={ref}
      className={cn("-mb-px whitespace-nowrap border-b-2 border-transparent px-3 py-2.5 text-sm font-semibold text-ink-2 hover:text-ink data-[state=active]:border-green data-[state=active]:text-green-ink", className)}
      {...props} />
  ),
);
UTabsTrigger.displayName = "UTabsTrigger";

const TabsContent = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>>(
  ({ className, ...props }, ref) => <TabsPrimitive.Content ref={ref} className={cn("focus-visible:outline-none data-[state=inactive]:hidden", className)} {...props} />,
);
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent, UTabsList, UTabsTrigger };
