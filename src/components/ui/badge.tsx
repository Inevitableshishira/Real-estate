import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-mono uppercase tracking-wider font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-black text-white shadow-sm hover:bg-zinc-800",
        secondary: "border-zinc-200 bg-zinc-100 text-zinc-800 hover:bg-zinc-200",
        outline: "border-zinc-300 text-zinc-800 hover:border-black hover:text-black",
        luxury: "border-zinc-200 bg-white/90 text-black backdrop-blur-md shadow-sm",
        available: "border-emerald-200 bg-emerald-50 text-emerald-800",
        reserved: "border-amber-200 bg-amber-50 text-amber-800",
        sold: "border-zinc-200 bg-zinc-100 text-zinc-500 line-through",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
