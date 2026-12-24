import DOMPurify from "dompurify";
import { Link } from "react-router-dom";
import type { Comment } from "../../../lib/devto";

export function BlogComment({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) {
  const { user, children } = comment;

  return (
    <div className={isReply ? "ml-6 border-l border-border pl-4" : ""}>
      <div className="mb-4 flex items-start gap-3">
        <img src={user.profile_image_90} alt="" className="h-10 w-10 shrink-0 rounded-full" />
        <div className="min-w-0 w-full border border-border rounded-lg p-4 md:p-5">
          {user.username ? (
            <Link to={`/u/${user.username}`} className="font-semibold text-sm text-text-primary hover:underline">
              {user.name} <span className="font-normal text-text-muted">@{user.username}</span>
            </Link>
          ) : (
            <p className="text-sm text-text-muted">Deleted user</p>
          )}
          {/* written by strangers, so anything that could run code is removed first */}
          <div
            className="prose prose-sm dark:prose-invert mt-2 max-w-none text-sm break-words"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.body_html) }}
          />
        </div>
      </div>

      {children.length > 0 && (
        <details className="ml-13 mb-4">
          <summary className="cursor-pointer select-none text-sm text-text-muted hover:text-text-primary">
            View {children.length} {children.length === 1 ? "reply" : "replies"}
          </summary>
          <div className="mt-4 space-y-4">
            {children.map((child) => <BlogComment key={child.id_code} comment={child} isReply={!isReply} />)}
          </div>
        </details>
      )}
    </div>
  );
}
