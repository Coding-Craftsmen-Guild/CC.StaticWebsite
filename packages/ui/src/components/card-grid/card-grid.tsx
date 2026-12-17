import { Children } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Reveal } from "../reveal/reveal";

// `*:flex-1`: each card fills its cell, so cards in a row match and list rows span the full width.
const cardGridItemVariants = cva("col-span-12 flex *:flex-1", {
  variants: {
    columns: {
      1: "",
      2: "md:col-span-6",
      3: "md:col-span-6 lg:col-span-4",
    },
  },
  defaultVariants: {
    columns: 3,
  },
});

interface CardGridProps extends VariantProps<typeof cardGridItemVariants> {
  /** One card per child; each is wrapped in a list item that reveals on scroll. */
  children: React.ReactNode;
  className?: string;
}

/** A list of cards: three, two and one per row as the screen narrows. */
const CardGrid: React.FC<CardGridProps> = ({ children, columns, className }) => {
  const perRow = columns ?? 3;

  return (
    <ul className={cn("grid grid-cols-12 gap-md list-none", className)}>
      {Children.toArray(children).map((child, index) => (
        <Reveal
          as="li"
          key={index}
          step={(index % perRow) as 0 | 1 | 2}
          className={cardGridItemVariants({ columns })}
        >
          {child}
        </Reveal>
      ))}
    </ul>
  );
};

export { CardGrid, cardGridItemVariants };
export type { CardGridProps };
