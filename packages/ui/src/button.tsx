"use client";

import { ReactNode, forwardRef } from "react";
import { twMerge } from "tailwind-merge";

export type ButtonVariant = "filled" | "outlined" | "ghost";
export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl";
export type ButtonColor = "primary" | "secondary" | "neutral";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  color?: ButtonColor;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

const getVariantClasses = (variant: ButtonVariant, color: ButtonColor): string => {
  const baseClasses = "backdrop-blur-sm shadow-lg transition-all duration-200 cursor-pointer";
  
  const variantMap = {
    filled: {
      primary: `${baseClasses} bg-brand-primary text-white border border-brand-primary/30 hover:bg-brand-primary-light hover:border-brand-primary-light/30 shadow-brand-primary/20`,
      secondary: `${baseClasses} bg-brand-secondary text-white border border-brand-secondary/30 hover:bg-brand-secondary-light hover:border-brand-secondary-light/30 shadow-brand-secondary/20`,
      neutral: `${baseClasses} bg-foreground text-background border border-foreground/30 hover:bg-foreground-light hover:border-foreground-light/30 shadow-foreground/20`,
    },
    outlined: {
      primary: `${baseClasses} bg-brand-primary/10 text-brand-primary border border-brand-primary/30 hover:bg-brand-primary/20 shadow-brand-primary/10`,
      secondary: `${baseClasses} bg-brand-secondary-light/30 text-foreground border border-brand-secondary/30 hover:bg-brand-secondary-light/50 shadow-brand-secondary/10`,
      neutral: `${baseClasses} bg-foreground/10 text-foreground border border-foreground/30 hover:bg-foreground/20 shadow-foreground/10`,
    },
    ghost: {
      primary: `${baseClasses} bg-brand-primary/5 text-brand-primary border border-transparent hover:bg-brand-primary/15 hover:border-brand-primary/30 shadow-brand-primary/5`,
      secondary: `${baseClasses} bg-brand-secondary/5 text-brand-secondary border border-transparent hover:bg-brand-secondary/15 hover:border-brand-secondary/30 shadow-brand-secondary/5`,
      neutral: `${baseClasses} bg-foreground/5 text-foreground border border-transparent hover:bg-foreground/15 hover:border-foreground/30 shadow-foreground/5`,
    },
  };

  return variantMap[variant][color];
};

const getSizeClasses = (size: ButtonSize): string => {
  const sizeMap = {
    xs: "px-xs py-1 text-xs font-medium rounded-sm min-h-[28px]",
    sm: "px-sm py-xs text-sm font-medium rounded-md min-h-[36px]",
    md: "px-md py-sm text-base font-semibold rounded-md min-h-[44px]",
    lg: "px-lg py-md text-lg font-semibold rounded-lg min-h-[52px]",
    xl: "px-xl py-lg text-xl font-bold rounded-lg min-h-[60px]",
  };

  return sizeMap[size];
};

const getDisabledClasses = (): string => {
  return "opacity-50 cursor-not-allowed hover:scale-100 active:scale-100";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    variant = "outlined", 
    size = "sm", 
    color = "primary", 
    disabled = false,
    className,
    onClick,
    type = "button",
    ...props 
  }, ref) => {
    const variantClasses = getVariantClasses(variant, color);
    const sizeClasses = getSizeClasses(size);
    const disabledClasses = disabled ? getDisabledClasses() : "";

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={twMerge(
          "inline-flex items-center justify-center gap-xs",
          "font-sans tracking-wide",
          "focus:outline-none focus:ring-2 focus:ring-brand-primary/50",
          "disabled:cursor-not-allowed",
          variantClasses,
          sizeClasses,
          disabledClasses,
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
