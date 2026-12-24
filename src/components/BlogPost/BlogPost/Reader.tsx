import { useEffect, type ReactNode } from "react";
import { ScrollRestoration } from "react-router-dom";
import type { Card } from "../../../lib/library";
import DockElement from "../DockElement";
import { BlogAuthorSkeleton } from "./Skeleton/BlogAuthorSkeleton";
import { BlogContentSkeleton } from "./Skeleton/BlogContentSkeleton";
import { BlogTitleSkeleton } from "./Skeleton/BlogTitleSkeleton";

interface ReaderProps {
  card: Card | null; // null while the article loads
  children: ReactNode;
}

// The quiet page around every article, from dev.to or written on Repeat
export function Reader({ card, children }: ReaderProps) {
  const title = card?.title;

  useEffect(() => {
    if (!title) return;
    document.title = `${title} | Repeat`;
    return () => {
      document.title = "Repeat";
    };
  }, [title]);

  return (
    <div className="min-h-screen">
      <ScrollRestoration />
      <div className="max-w-3xl mx-auto px-4 py-8">
        {card ? children : (
          <>
            <BlogAuthorSkeleton />
            <BlogTitleSkeleton />
            <BlogContentSkeleton />
          </>
        )}
      </div>

      <div className="flex fixed left-1/2 -translate-x-1/2 bottom-0 justify-center pb-6 z-50">
        <DockElement key={card?.id} card={card} />
      </div>
      {/* Bottom Gradient Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 w-full h-32 z-30 bg-gradient-to-t from-background to-transparent"
      />
    </div>
  );
}
