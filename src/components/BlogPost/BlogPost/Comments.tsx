import { getComments, type Article } from "../../../lib/devto";
import { useLoad } from "../../../lib/useLoad";
import { BlogComment } from "./BlogComment";

interface CommentsProps {
  article: Article;
  commentRef: React.RefObject<HTMLDivElement | null>;
}

const load = (id: string, signal: AbortSignal) => getComments(Number(id), signal);

export function Comments({ article, commentRef }: CommentsProps) {
  const { data: comments, error } = useLoad(String(article.id), load);

  return (
    <div id="comments" ref={commentRef} className="mt-16">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl font-bold">Comments{comments && ` (${comments.length})`}</h2>
        <a href={`${article.url}#comments`} target="_blank" rel="noopener noreferrer" className="text-sm text-text-secondary underline underline-offset-4">
          Reply on dev.to
        </a>
      </div>
      {error && <p className="text-text-muted">The comments could not be loaded.</p>}
      <div className="space-y-4">
        {comments?.map((comment) => <BlogComment key={comment.id_code} comment={comment} />)}
      </div>
    </div>
  );
}
