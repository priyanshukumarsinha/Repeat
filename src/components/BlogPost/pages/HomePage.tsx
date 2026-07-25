import { Link } from "react-router-dom";

import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-background px-4 py-8 text-text-primary sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
        <header className="flex items-center justify-between border-b border-border pb-6">
          <Link to="/" className="text-sm font-medium uppercase tracking-[0.24em] text-text-secondary transition-colors hover:text-text-primary">
            Repeat
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-4">
            <Link to="/2295989" className="text-sm text-text-secondary transition-colors hover:text-text-primary">
              Sample article
            </Link>
          </nav>
        </header>

        <main className="flex flex-1 items-center py-12 sm:py-16 lg:py-20">
          <section className="w-full">
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.24em] text-text-secondary">
              A quiet place for thinking
            </p>

            <h1
              className="max-w-3xl text-4xl font-semibold tracking-[-0.03em] text-text-primary sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-family-serif)" }}
            >
              Read with focus. Write with clarity.
            </h1>

            <p
              className="mt-6 max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl"
              style={{ maxWidth: "var(--max-reading-width)" }}
            >
              Repeat is a calm knowledge environment for reading, writing, and returning to ideas over time.
            </p>

            <div className="mt-8">
              <Button asChild variant="default">
                <Link to="/2295989">Open a sample article</Link>
              </Button>
            </div>
          </section>
        </main>

        <footer className="border-t border-border pt-6 text-sm text-text-secondary">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>Repeat · Thoughtful reading, written to last.</p>
            <div className="flex items-center gap-3">
              <Link to="/2295989" className="transition-colors hover:text-text-primary">
                Read sample
              </Link>
              <Separator orientation="vertical" className="h-4" />
              <span>Built for calm attention</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};