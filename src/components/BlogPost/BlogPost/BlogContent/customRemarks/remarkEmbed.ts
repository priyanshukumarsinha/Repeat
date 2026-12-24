import type { Root } from "mdast";
import { visit } from "unist-util-visit";

// The video id from a link, or from the id alone as in {% youtube abc123 %}
export const youtubeId = (kind: string, value: string) => {
  const id = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]+)/.exec(value)?.[1];
  return id ?? (kind === "youtube" && /^[\w-]+$/.test(value) ? value : null);
};

// dev.to writes embeds as {% embed address %}. A YouTube video becomes a player,
// and any other address becomes an ordinary link.
export function remarkEmbed() {
  return (tree: Root) => {
    visit(tree, "paragraph", (node) => {
      const text = node.children
        .map((child) => (child.type === "text" ? child.value : child.type === "link" ? child.url : ""))
        .join("");
      const tag = /^\{%\s*(\w+)\s+(\S+).*%\}$/s.exec(text.trim());
      if (!tag) return;

      const [, kind, value] = tag;
      const videoId = youtubeId(kind, value);
      if (videoId) {
        node.data = { ...node.data, hName: "youtube-embed", hProperties: { videoId } };
        node.children = [];
      } else if (/^https?:\/\//.test(value)) {
        node.children = [{ type: "link", url: value, children: [{ type: "text", value }] }];
      }
    });
  };
}
