import { useRef, useState, type ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createPost, deletePost, getPost, updatePost, type Post } from "../../lib/api";
import { savePicture } from "../../lib/pictures";
import { useAccount } from "../../lib/session";
import { keepUnsaved, readUnsaved, type Draft } from "../../lib/unsaved";
import { useAction } from "../../lib/useAction";
import { useLoad } from "../../lib/useLoad";
import { BlogContent } from "../BlogPost/BlogPost/BlogContent/BlogContent";
import { Button } from "../BlogPost/ui/button";
import { Field, inputStyle } from "../Site/Field";
import { Page } from "../Site/Page";
import { SolidButton } from "../Site/SolidButton";

const savedText = (post?: Post): Draft => ({
  title: post?.title ?? "",
  subHeading: post?.subHeading ?? "",
  tags: post?.tags.join(", ") ?? "",
  content: post?.content ?? "",
});

export const WritePage = () => <Page title="Write"><Editor /></Page>;

// Opens one of your posts or drafts in the editor
export const EditPage = () => {
  const { id = "" } = useParams();
  const { data: post, error } = useLoad(id, getPost);
  const account = useAccount();

  if (error) throw error; // shown by the error page of the route
  return (
    <Page title="Edit">
      {!post && <p className="text-text-muted">Loading the post...</p>}
      {/* the server checks this too. This only avoids showing a useless editor */}
      {post && (post.authorId === account?.id ? <Editor key={post.id} post={post} /> : <p>You can edit only your own posts.</p>)}
    </Page>
  );
};

const Editor = ({ post }: { post?: Post }) => {
  const account = useAccount()!; // these pages open only for someone signed in
  const navigate = useNavigate();
  const postId = post?.id ?? "";
  const [unsaved] = useState(() => readUnsaved(account.id, postId));
  const [draft, setDraft] = useState(unsaved ?? savedText(post));
  const [isRestored, setIsRestored] = useState(unsaved !== null);
  const [isKept, setIsKept] = useState(true);
  const [isPreview, setIsPreview] = useState(false);
  const text = useRef<HTMLTextAreaElement>(null);
  const { busy, error, run } = useAction();
  const isPublished = post?.published ?? false;

  const change = (part: Partial<Draft>) => {
    const next = { ...draft, ...part };
    setDraft(next);
    setIsKept(keepUnsaved(account.id, postId, next));
  };

  const startAgain = () => {
    keepUnsaved(account.id, postId, null);
    setDraft(savedText(post));
    setIsRestored(false);
  };

  const save = (published: boolean) =>
    run(async () => {
      const input = { ...draft, published, tags: draft.tags.split(",") };
      const saved = post ? await updatePost(post.id, input) : await createPost(input);
      keepUnsaved(account.id, postId, null);
      navigate(published ? `/p/${saved.id}` : "/me?drafts");
    });

  const remove = () => {
    if (!post || !window.confirm(`Delete “${post.title}”? This cannot be undone.`)) return;
    run(async () => {
      await deletePost(post.id);
      keepUnsaved(account.id, postId, null);
      navigate("/me");
    });
  };

  const addPicture = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // so the same file can be chosen again
    if (!file) return;
    const at = text.current?.selectionStart ?? draft.content.length;
    run(async () => {
      const picture = `\n\n![Describe the picture](${await savePicture(file)})\n\n`;
      change({ content: draft.content.slice(0, at) + picture + draft.content.slice(at) });
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{post ? "Edit" : "Write"}</h1>
      {isRestored && (
        <p className="rounded-md border border-border px-4 py-3 text-sm text-text-secondary">
          This is text you had not saved.{" "}
          <button type="button" onClick={startAgain} className="cursor-pointer underline">{post ? "Go back to the saved version" : "Start with an empty page"}</button>
        </p>
      )}
      {/* nothing can be typed while a picture or the post is being sent, so no words get lost */}
      <fieldset disabled={busy} className="space-y-6">
        <Field label="Title" value={draft.title} onChange={(title) => change({ title })} maxLength={255} />
        <Field label="Subtitle" value={draft.subHeading} onChange={(subHeading) => change({ subHeading })} maxLength={300} />
        <Field label="Topics" value={draft.tags} onChange={(tags) => change({ tags })} placeholder="react, travel" hint="Up to 5, with commas between them" />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="post-text" className="text-sm font-medium">Text</label>
            <div className="flex gap-3">
              <Button type="button" variant="outline" size="sm" aria-pressed={isPreview} onClick={() => setIsPreview(!isPreview)} className="cursor-pointer">
                {isPreview ? "Back to writing" : "Preview"}
              </Button>
              {!isPreview && (
                <Button asChild variant="outline" size="sm" className="cursor-pointer focus-within:ring-2 focus-within:ring-focus">
                  <label>
                    Add a picture
                    <input type="file" accept="image/*" onChange={addPicture} className="sr-only" />
                  </label>
                </Button>
              )}
            </div>
          </div>
          {isPreview ? (
            <div className="mt-3 min-h-96 rounded-md border border-border p-4"><BlogContent content={draft.content} /></div>
          ) : (
            <textarea
              id="post-text"
              ref={text}
              value={draft.content}
              onChange={(e) => change({ content: e.target.value })}
              rows={18}
              placeholder={"Write here. This uses Markdown:\n\n## A heading\n**bold**, *italic*, [a link](https://example.com)\n- a list"}
              className={`${inputStyle} mt-3 leading-7`}
            />
          )}
        </div>
      </fieldset>

      {error && <p role="alert" className="text-sm text-error">{error}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <SolidButton type="button" disabled={busy} onClick={() => save(true)}>{isPublished ? "Save changes" : "Publish"}</SolidButton>
        <Button type="button" variant="outline" disabled={busy} onClick={() => save(false)} className="h-auto cursor-pointer px-5 py-3">
          {isPublished ? "Move to drafts" : "Save as draft"}
        </Button>
        {post && <button type="button" disabled={busy} onClick={remove} className="cursor-pointer text-sm text-error underline">Delete</button>}
      </div>
      <p className="text-sm text-text-muted">
        {isKept ? "What you type stays in this browser until you save it. Drafts are private. Published posts can be sent to Google Gemini to answer readers' questions." : "This browser cannot keep unsaved text, so save before you leave."}
      </p>
    </div>
  );
};
