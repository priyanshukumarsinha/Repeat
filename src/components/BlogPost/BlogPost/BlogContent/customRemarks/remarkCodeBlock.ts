import type { Root } from "mdast";
import { visit } from "unist-util-visit";

export function remarkCodeBlock() {
  return (tree: Root) => {
    visit(tree, "code", (node) => {
      node.data = {
        ...node.data,
        hName: "code-block",
        hProperties: { language: node.lang || "text", code: node.value },
      };
    });
  };
}
