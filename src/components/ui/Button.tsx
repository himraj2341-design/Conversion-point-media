import { type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "dark" | "outline-dark" | "outline-light";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = AnchorProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-red text-brand-white border border-brand-red hover:bg-[#b82029] hover:border-[#b82029] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red",
  dark:
    "bg-brand-black text-brand-white border border-brand-black hover:bg-brand-navy hover:border-brand-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-black",
  "outline-dark":
    "bg-transparent text-brand-white border border-white/25 hover:border-brand-red hover:text-brand-white hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
  "outline-light":
    "bg-transparent text-brand-black border border-brand-navy/25 hover:border-brand-red hover:text-brand-black hover:bg-brand-navy/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.08em]",
  md: "px-6 py-3 text-xs tracking-[0.08em]",
  lg: "px-7 py-3.5 text-sm tracking-[0.06em]",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-[2px] font-medium uppercase transition-colors duration-200 cursor-pointer select-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
