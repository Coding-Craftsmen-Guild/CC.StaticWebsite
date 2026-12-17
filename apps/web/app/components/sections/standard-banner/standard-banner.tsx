import NextImage from "next/image";
import NextLink from "next/link";
import {
  GridRowContainer,
  GridColumnContainer,
  Section,
  Tag,
  Button,
  ButtonsContainer,
  Breadcrumbs,
  cn,
} from "@repo/ui";
import type { BreadcrumbItem, MediaProp } from "@repo/ui";
import type { LucideIcon } from "lucide-react";
import FoilIcon from "../../foil-icon";
import type { ButtonData } from "../../../data/page-content";

interface StandardBannerProps {
  breadcrumbs: BreadcrumbItem[];
  tag: string;
  title: string;
  subtitle?: string;
  buttons?: ButtonData[];
  bgImage: string;
  /** Extra lines under the subtitle, such as an article's author and date. */
  children?: React.ReactNode;
  /** A large foil icon in the right-hand columns from lg up, such as a craft's icon. */
  icon?: LucideIcon;
}

const StandardBannerSection: React.FC<StandardBannerProps> = ({
  breadcrumbs,
  tag,
  title,
  subtitle,
  buttons,
  bgImage,
  children,
  icon,
}) => {
  const BannerBg = ({ className }: { className?: string }) => (
    <NextImage src={bgImage} alt="" fill className={cn("object-cover", className)} />
  );
  const media: MediaProp = { kind: "image", component: BannerBg };

  return (
    <GridRowContainer stacked bgColor="background" className="pt-header" media={media}>
      <GridColumnContainer colSpan={12}>
        <Section py="xl" className="items-center">
          <GridColumnContainer colSpan={{ base: 12, lg: 8 }} className="flex flex-col gap-md">
            <Breadcrumbs items={breadcrumbs} linkComponent={NextLink} />
            <Tag label={tag} />
            <h1>{title}</h1>
            {subtitle && <p className="max-w-measure">{subtitle}</p>}
            {children}
            {buttons && buttons.length > 0 && (
              <ButtonsContainer>
                {buttons.map((btn, i) =>
                  btn.href ? (
                    <Button key={i} asChild color={btn.color} variant={btn.variant}>
                      <NextLink href={btn.href}>{btn.label}</NextLink>
                    </Button>
                  ) : (
                    <Button key={i} color={btn.color} variant={btn.variant}>
                      {btn.label}
                    </Button>
                  )
                )}
              </ButtonsContainer>
            )}
          </GridColumnContainer>
          {icon && (
            <GridColumnContainer
              colSpan={{ base: 12, lg: 4 }}
              className="hidden justify-end lg:flex"
            >
              <FoilIcon icon={icon} className="size-60" />
            </GridColumnContainer>
          )}
        </Section>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default StandardBannerSection;
