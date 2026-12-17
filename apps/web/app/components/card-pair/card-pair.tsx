import { Card, Reveal } from "@repo/ui";

interface CardPairItem {
  key: string;
  /** The card's title, an h3 under the section h2. */
  title: string;
  content: React.ReactNode;
}

interface CardPairProps {
  items: [CardPairItem, CardPairItem];
}

/** Two glass cards side by side from lg, each with a title and one visual (cloud, meters, logos). */
const CardPair: React.FC<CardPairProps> = ({ items }) => (
  <ul className="grid grid-cols-12 gap-y-md lg:gap-x-md list-none">
    {items.map((item, index) => (
      <Reveal key={item.key} as="li" step={(3 + index) as 3 | 4} className="col-span-12 lg:col-span-6 flex">
        <Card className="w-full gap-lg">
          <h3 className="text-xl">{item.title}</h3>
          {item.content}
        </Card>
      </Reveal>
    ))}
  </ul>
);

export default CardPair;
export type { CardPairItem };
