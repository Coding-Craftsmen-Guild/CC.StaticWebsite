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
import type { ButtonData } from "../../../data/page-content";

interface StandardBannerProps {
  breadcrumbs: BreadcrumbItem[];
  tag: string;
  title: string;
  subtitle?: string;
  buttons?: ButtonData[];
  bgImage: string;
}

const StandardBannerSection: React.FC<StandardBannerProps> = ({
  breadcrumbs,
  tag,
  title,
  subtitle,
  buttons,
  bgImage,
}) => {
  const BannerBg = ({ className }: { className?: string }) => (
    <NextImage src={bgImage} alt="" fill className={cn("object-cover", className)} />
  );
  const media: MediaProp = { kind: "image", component: BannerBg };

  return (
    <GridRowContainer bgColor="background" className="pt-header" media={media} border="top">
      <GridColumnContainer colSpan={12}>
        <Section py="xl">
          <GridColumnContainer colSpan={8} className="flex flex-col gap-md">
            <Breadcrumbs items={breadcrumbs} linkComponent={NextLink} />
            <Tag label={tag} />
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
            {buttons && buttons.length > 0 && (
              <ButtonsContainer>
                {buttons.map((btn, i) => (
                  <Button key={i} color={btn.color} variant={btn.variant}>
                    {btn.label}
                  </Button>
                ))}
              </ButtonsContainer>
            )}
          </GridColumnContainer>
        </Section>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default StandardBannerSection;
