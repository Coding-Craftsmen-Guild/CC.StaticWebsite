import type { InsightBlock } from "../../data/types";

interface ArticleBodyProps {
  blocks: InsightBlock[];
}

/** The text of a blog post: paragraphs, subheadings, pull quotes and lists at reading width. */
const ArticleBody: React.FC<ArticleBodyProps> = ({ blocks }) => (
  <div className="flex flex-col gap-md max-w-measure">
    {blocks.map((block, index) => {
      switch (block.type) {
        case "h2":
          return (
            <h2 key={index} className="text-3xl pt-md">
              {block.text}
            </h2>
          );
        case "quote":
          return (
            <blockquote key={index} className="border-l border-brand-primary/30 pl-md">
              <p className="text-2xl font-light text-foreground">{block.text}</p>
            </blockquote>
          );
        case "list":
          return (
            <ul key={index} className="flex flex-col gap-xs list-disc pl-md marker:text-brand-primary">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        default:
          return <p key={index}>{block.text}</p>;
      }
    })}
  </div>
);

export default ArticleBody;
