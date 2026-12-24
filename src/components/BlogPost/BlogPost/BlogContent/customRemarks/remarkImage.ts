import type { Root } from "mdast";
import { visit } from "unist-util-visit";

export function remarkImage() {
  return (tree: Root) => {
    visit(tree, "image", (node) => {
      node.data = {
        ...node.data,
        hName: "blog-image",
        hProperties: { src: node.url, alt: node.alt ?? "" },
      };
    });
  };
}
