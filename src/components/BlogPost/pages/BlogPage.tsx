import { useRef, useState } from "react";
import { ScrollRestoration, useParams } from "react-router-dom";
import type { Article } from "../../../lib/devto";
import { BlogPost } from "../BlogPost/BlogPost";
import DockElement from "../DockElement";

export function BlogPage() {
  const commentRef = useRef<HTMLDivElement>(null);
  const [article, setArticle] = useState<Article | null>(null);
  const { articleId, username, slug } = useParams();

  return (
    <div className="min-h-screen">
      <ScrollRestoration />
      <BlogPost address={articleId ?? `${username}/${slug}`} commentRef={commentRef} onLoad={setArticle} />

      <div className="flex fixed left-1/2 -translate-x-1/2 bottom-0 justify-center pb-6 z-50">
        <DockElement key={article?.id} article={article} commentRef={commentRef} />
      </div>
      {/* Bottom Gradient Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 w-full h-32 z-30 bg-gradient-to-t from-background to-transparent"
      />
    </div>
  );
}
