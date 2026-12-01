import type { ArticleBlock } from "@/lib/types";

/** Renders the shared block field used by articles and editorial pages. */
export default function Prose({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose-istc text-[16px] leading-relaxed text-text">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2 key={index} className="mb-3 mt-9 text-[21px] font-semibold first:mt-0">
              {block.text}
            </h2>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "callout") {
          return (
            <p
              key={index}
              className="my-6 rounded-lg border-l-[3px] border-accent bg-accent-soft px-5 py-4 text-[15px] text-text"
            >
              {block.text}
            </p>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
