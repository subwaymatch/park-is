import Link from "next/link";

const LINK = /\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g;

/**
 * Text with inline links, and line breaks written as \n. A link is written as [text](https://…), which opens in a new
 * tab, or as [text](/page) for a page of this site, which doesn't.
 */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  text.split("\n").forEach((line, l) => {
    if (l) parts.push(<br key={l} />);
    let last = 0;
    for (const m of line.matchAll(LINK)) {
      parts.push(line.slice(last, m.index));
      const key = `${l}-${m.index}`;
      parts.push(
        m[2].startsWith("/") ? (
          <Link key={key} href={m[2]} className="inline-link">
            {m[1]}
          </Link>
        ) : (
          <a key={key} href={m[2]} target="_blank" rel="noopener" className="inline-link">
            {m[1]}
          </a>
        ),
      );
      last = m.index + m[0].length;
    }
    parts.push(line.slice(last));
  });
  return parts;
}
