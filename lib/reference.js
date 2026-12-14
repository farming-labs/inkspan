import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";

let mdx;
let markdown;

export default function referenceParser(format) {
  if (format === "mdx") {
    return (mdx ??= unified().use(remarkParse).use(remarkMdx).use(remarkGfm).use(setextUnderline));
  }
  return (markdown ??= unified().use(remarkParse).use(remarkGfm));
}

// The Setext underline handler of mdast-util-from-markdown's production build. Its development
// build, which bundlers and test runners load under the `development` condition, first asserts
// that the heading is on top of the stack. With unclosed inline JSX in the heading it is not, and
// the assertion threw where the production build goes on to report the missing closing tag.
function setextUnderline() {
  const data = this.data();
  (data.fromMarkdownExtensions ??= []).push({
    exit: {
      setextHeadingLineSequence(token) {
        const node = this.stack[this.stack.length - 1];
        node.depth = this.sliceSerialize(token).codePointAt(0) === 61 ? 1 : 2;
      },
    },
  });
}
