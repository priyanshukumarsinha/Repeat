import { useState, type FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { addComment, deleteComment, getPostComments, type PostComment } from "../../lib/api";
import { useAccount } from "../../lib/session";
import { useAction } from "../../lib/useAction";
import { useLoad } from "../../lib/useLoad";
import { inputStyle } from "../Site/Field";
import { SolidButton } from "../Site/SolidButton";

export const PostComments = ({ postId }: { postId: string }) => {
  const { data, error: loadError } = useLoad(postId, getPostComments);
  const account = useAccount();
  const { pathname } = useLocation();
  const [added, setAdded] = useState<PostComment[]>([]);
  const [removed, setRemoved] = useState<string[]>([]);
  const [text, setText] = useState("");
  const { busy, error, run } = useAction();
  const loaded = data?.filter(({ id }) => !added.some((one) => one.id === id)) ?? [];
  const comments = [...added, ...loaded].filter(({ id }) => !removed.includes(id));

  const add = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const comment = await addComment(postId, text);
      setAdded((old) => [comment, ...old]);
      setText("");
    });
  };

  const remove = (id: string) =>
    run(async () => {
      await deleteComment(postId, id);
      setRemoved((old) => [...old, id]);
    });

  return (
    <div id="comments" className="mt-16">
      <h2 className="mb-6 text-2xl font-bold">Comments{data && ` (${comments.length})`}</h2>
      {account ? (
        <form onSubmit={add} className="mb-8">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-label="Your comment"
            placeholder="Write a comment"
            maxLength={2000}
            rows={3}
            className={inputStyle}
          />
          <SolidButton type="submit" disabled={busy || !text.trim()} className="mt-3 py-2">Comment</SolidButton>
        </form>
      ) : (
        <p className="mb-8 text-sm text-text-secondary">
          <Link to="/signin" state={{ from: pathname }} className="underline">Sign in</Link> to comment.
        </p>
      )}
      {error && <p role="alert" className="mb-4 text-sm text-error">{error}</p>}
      {loadError && <p className="text-text-muted">The comments could not be loaded.</p>}
      <div className="space-y-4">
        {comments.map(({ id, content, authorId, authorName }) => (
          <div key={id} className="rounded-lg border border-border p-4 md:p-5">
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <p className="min-w-0 break-words font-semibold">{authorName}</p>
              {authorId === account?.id && (
                <button type="button" disabled={busy} onClick={() => remove(id)} className="shrink-0 cursor-pointer text-xs text-text-muted hover:text-text-primary">
                  Delete
                </button>
              )}
            </div>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm text-text-secondary">{content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
