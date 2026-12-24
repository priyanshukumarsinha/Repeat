import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { pageFor } from "../../../lib/devto";
import { readLibrary, toggleSaved, unfinished } from "../../../lib/library";
import { BlogDiv } from "../OtherArticles/BlogDiv";
import { Button } from "../ui/button";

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
        <header className="flex items-center justify-between border-b border-border pb-6">
          <Link to="/" className="text-sm font-medium uppercase tracking-[0.24em] text-text-secondary transition-colors hover:text-text-primary">
            Repeat
          </Link>
          <nav aria-label="Primary">
            <Link to="/2295989" className="text-sm text-text-secondary transition-colors hover:text-text-primary">
              Sample article
            </Link>
          </nav>
        </header>

        <main className="flex-1 py-12 sm:py-16">
          <h1
            className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-family-serif)" }}
          >
            Read dev.to with focus.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary">
            A quiet page for articles from dev.to. Save them, stop when you like, and come back to the same place. No account needed.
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
            <Button type="submit" disabled={!typed.trim()} className="h-auto py-3 bg-text-primary text-background hover:bg-text-secondary cursor-pointer">Open</Button>
          </form>
          {isUnclear && <p role="alert" className="mt-3 text-sm text-error">This is not a dev.to article or a username.</p>}

          {reading.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-xl font-semibold">Continue reading</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reading.map(({ card, fraction }) => (
                  <BlogDiv key={card.id} id={card.id} title={card.title} note={`${card.author} · ${Math.round(fraction * 100)}% read`} />
                ))}
              </div>
            </section>
          )}

          <section className="mt-16">
            <h2 className="mb-6 text-xl font-semibold">Saved</h2>
            {library.saved.length === 0 && <p className="text-text-muted">Articles you save appear here. They stay in this browser.</p>}
            <div className="grid gap-4 sm:grid-cols-2">
              {library.saved.map((card) => (
                <BlogDiv key={card.id} id={card.id} title={card.title} description={card.description} note={`${card.author} · ${card.reading_time_minutes} min read`}>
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
        </main>

        <footer className="border-t border-border pt-6 text-sm text-text-secondary">
          Articles belong to their authors and come from the public dev.to API.
        </footer>
      </div>
    </div>
  );
};
