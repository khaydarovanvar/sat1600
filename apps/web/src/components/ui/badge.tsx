import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold [&_svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-mint text-deep-ink",
        purple: "bg-purple-bg text-purple-ink",
        warn: "bg-warn-bg text-warn-ink",
        err: "bg-err-bg text-err",
        outline: "border border-line-2 text-ink-2",
        muted: "bg-muted text-ink-2",
        solid: "bg-green text-white",
        gold: "bg-gold-bg text-gold-ink",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
