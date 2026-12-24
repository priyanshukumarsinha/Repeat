import { useCallback, useEffect, useRef, useState } from "react";
import { getArticle, type Article } from "../../../lib/devto";
import { cardOf, fractionRead, progressOf, readLibrary, saveProgress, unfinished } from "../../../lib/library";
import { useLoad } from "../../../lib/useLoad";
import { OtherArticles } from "../OtherArticles/OtherArticles";
import { BlogAuthor } from "./BlogAuthor";
import { BlogContent } from "./BlogContent/BlogContent";
import { BlogTitle } from "./BlogTitle";
import { Comments } from "./Comments";
import { BlogAuthorSkeleton } from "./Skeleton/BlogAuthorSkeleton";
import { BlogContentSkeleton } from "./Skeleton/BlogContentSkeleton";
import { BlogTitleSkeleton } from "./Skeleton/BlogTitleSkeleton";

interface BlogPostProps {
  address: string;
  commentRef: React.RefObject<HTMLDivElement | null>;
  onLoad: (article: Article) => void;
}

export function BlogPost({ address, commentRef, onLoad }: BlogPostProps) {
  const { data: article, error } = useLoad(address, getArticle);

  useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | Repeat`;
    onLoad(article);
    return () => {
      document.title = "Repeat";
    };
  }, [article, onLoad]);

  if (error) throw error; // shown by the error page of the route

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {article ? (
        <>
          <BlogAuthor article={article} />
          <BlogTitle title={article.title} />
          <ReadingProgress key={article.id} article={article}>
            <BlogContent content={article.body_markdown} />
          </ReadingProgress>
          <Comments key={`comments-${article.id}`} article={article} commentRef={commentRef} />
          <OtherArticles key={`more-${article.id}`} author={article.user} currentId={article.id} />
        </>
      ) : (
        <>
          <BlogAuthorSkeleton />
          <BlogTitleSkeleton />
          <BlogContentSkeleton />
        </>
      )}
    </div>
  );
}

// Shows a bar at the top, remembers the place, and offers to go back to it next time
function ReadingProgress({ article, children }: { article: Article; children: React.ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [fraction, setFraction] = useState(0);
  const [resumeAt, setResumeAt] = useState(() => {
    const library = readLibrary(localStorage);
    return unfinished(library).some(({ card }) => card.id === article.id) ? progressOf(library, article.id) : 0;
  });

  const measure = useCallback(() => {
    if (!content.current) return 0;
    const { top, height } = content.current.getBoundingClientRect();
    return fractionRead(top, height, window.innerHeight);
  }, []);

  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      setFraction(measure());
      // save after a short pause, not for every pixel
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        try {
          saveProgress(localStorage, cardOf(article), measure());
        } catch {
          // the place is not remembered, but reading still works
        }
      }, 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [article, measure]);

  const resume = () => {
    const box = content.current;
    if (!box) return;
    const { top, height } = box.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + top + resumeAt * (height - window.innerHeight) });
    setResumeAt(0);
  };

  const percent = Math.round(fraction * 100);
  return (
    <>
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed top-0 left-0 z-50 h-0.5 bg-text-primary"
        style={{ width: `${percent}%` }}
      />
      {resumeAt > 0 && (
        <button
          type="button"
          onClick={resume}
          className="mb-8 rounded-full border border-border px-4 py-2 text-sm text-text-secondary hover:text-text-primary cursor-pointer"
        >
          Continue from {Math.round(resumeAt * 100)}%
        </button>
      )}
      <div ref={content}>{children}</div>
    </>
  );
}
