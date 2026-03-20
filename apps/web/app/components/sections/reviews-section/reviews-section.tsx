import {
  Avatar,
  Card,
  CardCtaLink,
  Carousel3D,
  GridColumnContainer,
  Section,
} from "@repo/ui";
import type { ReviewData } from "../../../data/page-content";
import TextSection from "../text-section";

interface ReviewsSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  reviews: ReviewData[];
  reviewerName: string;
  reviewerTitle: string;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  tag,
  heading,
  paragraph,
  reviews,
  reviewerName,
  reviewerTitle,
}) => {
  return (
    <Section py="2xl" className="gap-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <Carousel3D autoplay slidesPerView={2} autoplaySpeed={5000}>
          {reviews.map((review) => (
            <Card key={review.reviewerName}>
              <div className="flex-1 flex flex-col justify-center items-center gap-md">
                <p className="text-xl text-center font-medium text-foreground">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex flex-col items-center gap-xs w-full">
                  <div className="flex flex-col items-center">
                    <span className="font-semibold text-sm text-foreground">
                      {review.reviewerName}
                    </span>
                    <span className="text-xs text-foreground-light">
                      {review.reviewerTitle}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-row gap-md items-center pt-md border-t border-brand-primary/20">
                <div className="shrink-0">
                  <Avatar name={reviewerName} className="w-14 h-14 text-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-foreground">
                    {reviewerName}
                  </span>
                  <label className="text-brand-primary">{reviewerTitle}</label>
                </div>
              </div>
              <CardCtaLink label="Explore review" />
            </Card>
          ))}
        </Carousel3D>
      </GridColumnContainer>
    </Section>
  );
};

export default ReviewsSection;
