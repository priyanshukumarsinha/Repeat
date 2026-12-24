import { useMemo, useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { BlogImage } from "./BlogImage";
import { CodeBlock } from "./CodeBlock";
import { ImageModal } from "./ImageModal";
import { YoutubeEmbed } from "./YoutubeEmbed";
import { remarkCodeBlock } from "./customRemarks/remarkCodeBlock";
import { remarkEmbed } from "./customRemarks/remarkEmbed";
import { remarkImage } from "./customRemarks/remarkImage";

const plugins = [remarkGfm, remarkCodeBlock, remarkImage, remarkEmbed];

// Some articles start with settings between two --- lines, which are not part of the text
const withoutSettings = (content: string) => content.replace(/^\s*---\r?\n[\s\S]*?\r?\n---\r?\n/, "");

export function BlogContent({ content }: { content: string }) {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  // Our own elements, made by the plugins above
  const components = useMemo(
    () => ({
      "code-block": CodeBlock,
      "youtube-embed": YoutubeEmbed,
      "blog-image": ({ src, alt }: { src: string; alt: string }) => (
        <BlogImage src={src} alt={alt} onClick={() => setSelectedImage({ src, alt })} />
      ),
    }) as unknown as Components,
    []
  );

  return (
    <>
      <article className="prose prose-neutral dark:prose-invert max-w-none break-words prose-headings:font-semibold prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-pre:p-0 prose-pre:bg-transparent">
        <ReactMarkdown remarkPlugins={plugins} components={components}>
          {withoutSettings(content)}
        </ReactMarkdown>
      </article>
      {selectedImage && <ImageModal {...selectedImage} onClose={() => setSelectedImage(null)} />}
    </>
  );
}
