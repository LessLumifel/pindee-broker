type RichTextRendererProps = {
  content: string;
};

export function RichTextRenderer({ content }: RichTextRendererProps) {
  const blocks = content.split("\n\n").filter(Boolean);

  return (
    <div className="prose-lite text-base leading-8 text-muted">
      {blocks.map((block) => {
        if (block.startsWith("## ")) {
          return <h2 key={block}>{block.replace("## ", "")}</h2>;
        }

        if (block.startsWith("### ")) {
          return <h3 key={block}>{block.replace("### ", "")}</h3>;
        }

        return <p key={block}>{block}</p>;
      })}
    </div>
  );
}
