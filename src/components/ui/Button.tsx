import { cn } from "@/lib/utils";
import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "teal" | "amber";
type Size    = "sm" | "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:   "bg-[#1f4080] text-white hover:bg-[#14284f] shadow-sm",
  secondary: "bg-[#f0f6ff] text-[#1f4080] hover:bg-[#ddeaf9]",
  outline:   "border border-[#1f4080] text-[#1f4080] hover:bg-[#f0f6ff]",
  ghost:     "text-[#475569] hover:bg-[#f1f5f9] hover:text-[#0d1b35]",
  teal:      "bg-[#0d9488] text-white hover:bg-[#0a7c73] shadow-sm",
  amber:     "bg-[#f59e0b] text-white hover:bg-[#d97706] shadow-sm",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-3 py-1.5 text-sm rounded-md gap-1.5",
  md: "px-4 py-2 text-sm rounded-lg gap-2",
  lg: "px-6 py-3 text-base rounded-xl gap-2.5",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  href?: string;
  className?: string;
  children: React.ReactNode;
};

export default function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#2a5ba8] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button className={base} {...props}>
      {children}
    </button>
  );
}
