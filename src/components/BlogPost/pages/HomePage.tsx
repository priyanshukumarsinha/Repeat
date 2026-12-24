import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPosts, hasAccounts } from "../../../lib/api";
import { pageFor } from "../../../lib/devto";
import { pageOf, readLibrary, toggleSaved, unfinished } from "../../../lib/library";
import { useLoad } from "../../../lib/useLoad";
import { PostCard } from "../../Posts/PostCard";
import { SiteFooter } from "../../Site/SiteFooter";
import { SiteHeader } from "../../Site/SiteHeader";
import { SolidButton } from "../../Site/SolidButton";
import { BlogDiv } from "../OtherArticles/BlogDiv";

export const HomePage = () => {
  const [library, setLibrary] = useState(() => readLibrary(localStorage));
  const [typed, setTyped] = useState("");
  const [isUnclear, setIsUnclear] = useState(false);
  const navigate = useNavigate();
  const reading = unfinished(library).slice(0, 3);

  const open = (e: FormEvent) => {
    e.preventDefault();
    const page = pageFor(typed);
    if (page) navigate(page);
    else setIsUnclear(true);
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-text-primary sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
        <SiteHeader />

        <main className="flex-1 py-12 sm:py-16">
          <h1
            className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-family-serif)" }}
          >
            {hasAccounts ? "Read and write with focus." : "Read dev.to with focus."}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
            A quiet page for articles from dev.to{hasAccounts && " and posts written here"}. Save them, stop when you like, and come back to the same place. No account needed.
          </p>

          <form onSubmit={open} className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <input
              value={typed}
              onChange={(e) => {
                setTyped(e.target.value);
                setIsUnclear(false);
              }}
              aria-label="A dev.to link or a username"
              aria-invalid={isUnclear}
              placeholder="Paste a dev.to link, or type a username"
              className="flex-1 rounded-md border border-border bg-surface px-4 py-3 text-text-primary placeholder:text-text-muted"
            />
            <SolidButton type="submit" disabled={!typed.trim()}>Open</SolidButton>
          </form>
          {isUnclear && <p role="alert" className="mt-3 text-sm text-error">This is not a dev.to article or a username.</p>}

          {reading.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-xl font-semibold">Continue reading</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reading.map(({ card, fraction }) => (
                  <BlogDiv key={card.id} to={pageOf(card.id)} title={card.title} note={`${card.author} · ${Math.round(fraction * 100)}% read`} />
                ))}
              </div>
            </section>
          )}

          <section className="mt-16">
            <h2 className="mb-6 text-xl font-semibold">Saved</h2>
            {library.saved.length === 0 && <p className="text-text-muted">Articles you save appear here. They stay in this browser.</p>}
            <div className="grid gap-4 sm:grid-cols-2">
              {library.saved.map((card) => (
                <BlogDiv key={card.id} to={pageOf(card.id)} title={card.title} description={card.description} note={`${card.author} · ${card.reading_time_minutes} min read`}>
                  <button
                    type="button"
                    aria-label={`Remove ${card.title}`}
                    onClick={() => setLibrary(toggleSaved(localStorage, card))}
                    className="shrink-0 text-xs text-text-muted hover:text-text-primary cursor-pointer"
                  >
                    Remove
                  </button>
                </BlogDiv>
              ))}
            </div>
          </section>
          {hasAccounts && <NewPosts />}
        </main>

        <SiteFooter />
      </div>
    </div>
  );
};

// The latest posts written on Repeat. If they cannot be loaded, reading dev.to still works.
const NewPosts = () => {
  const { data } = useLoad("blogs", getPosts);
  if (!data || data.blogs.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-semibold">Written on Repeat</h2>
        <Link to="/posts" className="shrink-0 text-sm text-text-secondary underline underline-offset-4">See all</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {data.blogs.slice(0, 4).map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </section>
  );
};
