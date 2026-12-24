import { useState, type FormEvent } from "react";
import { askPosts, type Answer } from "../../lib/api";
import { useAction } from "../../lib/useAction";
import { BlogDiv } from "../BlogPost/OtherArticles/BlogDiv";
import { Field } from "../Site/Field";
import { Page } from "../Site/Page";
import { SolidButton } from "../Site/SolidButton";

// Asks a question and shows an answer taken from the posts, with its sources
export const AskPage = () => {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<Answer | null>(null);
  const { busy, error, run } = useAction();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      setResult(null);
      setResult(await askPosts(question.trim()));
    });
  };

  return (
    <Page title="Ask this blog">
      <h1 className="text-3xl font-bold">Ask this blog</h1>
      <p className="mt-3 text-text-secondary">
        Answers come only from posts written on Repeat, and link to the posts they used. Your question is sent to Google Gemini.
      </p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        <Field label="Your question" value={question} onChange={setQuestion} maxLength={500} />
        <SolidButton type="submit" disabled={busy || question.trim().length < 3}>Ask</SolidButton>
      </form>

      {error && <p role="alert" className="mt-8 text-sm text-error">{error}</p>}
      <div aria-live="polite" className="mt-10">
        {busy && <p className="text-text-muted">Reading the posts...</p>}
        {result && !result.answer && <p>No post answers this yet. Try asking it another way.</p>}
        {result?.answer && (
          <>
            <p className="whitespace-pre-wrap break-words text-lg leading-8">{result.answer}</p>
            <h2 className="mt-10 mb-4 text-xl font-semibold">From these posts</h2>
            <div className="grid gap-4">
              {result.sources.map(({ postId, title, authorName, excerpt }) => (
                <BlogDiv key={postId} to={`/p/${postId}`} title={title} description={excerpt} note={authorName} />
              ))}
            </div>
            <p className="mt-6 text-sm text-text-muted">Written by AI from what people posted here. Open the post to check it.</p>
          </>
        )}
      </div>
    </Page>
  );
};
