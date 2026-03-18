"use client";

import { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

const cardBase = twMerge([
  "bg-background/80 backdrop-blur-sm",
  "border border-brand-primary/30",
  "hover:bg-background-elevated/60 hover:border-brand-primary/80",
  "transition-all duration-200",
  "rounded-lg p-md",
  "flex flex-col gap-md",
  "select-none",
]);


type CardVariant = "vertical" | "horizontal";

type CardProps = {
  className?: string;
  children?: ReactNode;
  variant?: CardVariant;
};

const Card = ({ className, children, variant = "vertical" }: CardProps) => (
  <div
    className={twMerge(
      cardBase,
      variant === "horizontal" && "flex-row items-center",
      variant === "vertical" && "flex-col",
      className,
    )}
  >
    {children}
  </div>
);

const CardIcon = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={twMerge(
      "rounded-md bg-brand-primary/10 backdrop-blur-sm w-fit h-fit",
      "border border-brand-primary/30 flex items-center justify-center text-brand-primary p-sm",
      className,
    )}
  >
    {children}
  </div>
);

const CardImage = ({
  src,
  alt = "",
  className,
}: {
  src?: string;
  alt?: string;
  className?: string;
}) => (
  <div
    className={twMerge(
      "rounded-md w-full h-48 overflow-hidden relative",
      className,
    )}
  >
    {src ? (
      <img src={src} alt={alt} className="object-cover w-full h-full" />
    ) : (
      <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[rgba(74,45,156,0.5)] to-[rgba(30,22,64,0.85)]">
        <img src="/imagery/logo.png" alt={alt} className="h-16 w-16" />
      </div>
    )}
  </div>
);

const CardContent = ({
  title,
  description,
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) => (
  <div className={twMerge("flex flex-col gap-xs", className)}>
    <h4 className={className}>{title}</h4>
    <p className={"text-sm"}>{description}</p>
  </div>
);

const CardCtaLink = ({
  label = "Explore",
  className,
}: {
  label?: string;
  href?: string;
  className?: string;
}) => (
  <span
    className={twMerge(
      "flex items-center gap-xs justify-end text-sm mt-auto",
      "text-brand-primary",
      "hover:text-brand-primary-light transition-colors duration-200",
      className,
    )}
  >
    {label}
  </span>
);

export { Card, CardIcon, CardImage, CardContent, CardCtaLink };
