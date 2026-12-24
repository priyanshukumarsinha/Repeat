import type { PostSummary } from "./api";
import type { ArticleSummary } from "./devto";

// Saved articles and reading progress. They stay in this browser, so no account is needed.
// Articles from dev.to have a number, and posts written on Repeat have a text id.
export type Card = Pick<ArticleSummary, "title" | "description" | "reading_time_minutes"> & { id: number | string; author: string };

export const pageOf = (id: Card["id"]) => (typeof id === "string" ? `/p/${id}` : `/${id}`);

export interface Progress {
  card: Card;
  fraction: number; // how far down the article, from 0 to 1
  readAt: number;
}

export interface Library {
  saved: Card[]; // newest first
  reading: Progress[]; // newest first
}

type Store = Pick<Storage, "getItem" | "setItem">;

const KEY = "repeat_library";
const MOST_READING = 50;
const DONE = 0.95;

export const cardOf = ({ id, title, description, reading_time_minutes, user }: ArticleSummary): Card => ({
  id,
  title,
  description,
  reading_time_minutes,
  author: user.name,
});

export const cardOfPost = ({ id, title, subHeading, readTime, authorName }: PostSummary): Card => ({
  id,
  title,
  description: subHeading,
  reading_time_minutes: readTime,
  author: authorName,
});

const isCard = (card: Partial<Card> | null | undefined) => (typeof card?.id === "number" || typeof card?.id === "string") && typeof card.title === "string";

// Entries that cannot be read are left out, so a damaged one never breaks the page
export const readLibrary = (store: Store): Library => {
  try {
    const { saved, reading } = JSON.parse(store.getItem(KEY) ?? "{}");
    return {
      saved: Array.isArray(saved) ? saved.filter(isCard) : [],
      reading: Array.isArray(reading) ? reading.filter((one) => isCard(one?.card) && one.fraction >= 0 && one.fraction <= 1) : [],
    };
  } catch {
    return { saved: [], reading: [] };
  }
};

// Throws when the browser is full or blocks storage, so that nobody thinks an article was saved
const write = (store: Store, library: Library) => {
  store.setItem(KEY, JSON.stringify(library));
  return library;
};

export const isSaved = ({ saved }: Library, id: Card["id"]) => saved.some((card) => card.id === id);

export const toggleSaved = (store: Store, card: Card) => {
  const library = readLibrary(store);
  const saved = isSaved(library, card.id) ? library.saved.filter(({ id }) => id !== card.id) : [card, ...library.saved];
  return write(store, { ...library, saved });
};

export const saveProgress = (store: Store, card: Card, fraction: number, readAt = Date.now()) => {
  const library = readLibrary(store);
  const others = library.reading.filter((one) => one.card.id !== card.id);
  return write(store, { ...library, reading: [{ card, fraction, readAt }, ...others].slice(0, MOST_READING) });
};

export const progressOf = ({ reading }: Library, id: Card["id"]) => reading.find(({ card }) => card.id === id)?.fraction ?? 0;

// Started but not finished
export const unfinished = ({ reading }: Library) => reading.filter(({ fraction }) => fraction > 0.02 && fraction < DONE);

// How far the bottom of the screen has moved through the article
export const fractionRead = (articleTop: number, articleHeight: number, screenHeight: number) => {
  const distance = articleHeight - screenHeight;
  if (distance <= 0) return 1; // all of it fits on the screen
  return Math.min(1, Math.max(0, -articleTop / distance));
};
