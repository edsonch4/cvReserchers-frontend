import { cn } from "@/lib/utils";

type Variant = "default" | "navy" | "teal" | "amber" | "green" | "purple" | "red" | "gray" | "outline";

const variants: Record<Variant, string> = {
  default: "bg-[#ddeaf9] text-[#1f4080]",
  navy:    "bg-[#1f4080] text-white",
  teal:    "bg-[#ccfbf1] text-[#0a7c73]",
  amber:   "bg-[#fef3c7] text-[#d97706]",
  green:   "bg-[#dcfce7] text-[#16a34a]",
  purple:  "bg-[#ede9fe] text-[#7c3aed]",
  red:     "bg-[#fee2e2] text-[#dc2626]",
  gray:    "bg-[#f1f5f9] text-[#475569]",
  outline: "border border-[#cbd5e1] text-[#475569] bg-transparent",
};

type BadgeProps = {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
};

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
