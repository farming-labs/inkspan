import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";

let mdx;
let markdown;

export default function referenceParser(format) {
  if (format === "mdx") return (mdx ??= unified().use(remarkParse).use(remarkMdx).use(remarkGfm));
  return (markdown ??= unified().use(remarkParse).use(remarkGfm));
}
