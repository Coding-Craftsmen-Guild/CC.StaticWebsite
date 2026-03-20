import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const sectionVariants = cva("grid grid-cols-12 relative z-20", {
  variants: {
    py: {
      none: "",
      xs: "py-xs",
      sm: "py-sm",
      md: "py-md",
      lg: "py-lg",
      xl: "py-xl",
      "2xl": "py-2xl",
      "3xl": "py-3xl",
    },
  },
  defaultVariants: {
    py: "none",
  },
});

interface SectionProps {
  py?: VariantProps<typeof sectionVariants>["py"];
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ py, className, children }) => {
  return (
    <section className={cn(sectionVariants({ py }), className)}>
      {children}
    </section>
  );
};

export { Section, sectionVariants };
export type { SectionProps };
