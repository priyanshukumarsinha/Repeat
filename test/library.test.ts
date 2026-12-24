import { beforeEach, describe, expect, it, vi } from "vitest";
import { getArticle, NotFoundError, pageFor } from "../src/lib/devto";
import { fractionRead, isSaved, pageOf, progressOf, readLibrary, saveProgress, toggleSaved, unfinished, type Card } from "../src/lib/library";

const memory = (value: string | null = null) => ({
  getItem: () => value,
  setItem: (_: string, next: string) => void (value = next),
});
const card = (id: number): Card => ({ id, title: `Article ${id}`, description: "", reading_time_minutes: 3, author: "Asha" });

describe("saved articles", () => {
  it("are kept newest first, and a second press removes one", () => {
    const store = memory();
    toggleSaved(store, card(1));
    toggleSaved(store, card(2));
    expect(readLibrary(store).saved.map(({ id }) => id)).toEqual([2, 1]);
    toggleSaved(store, card(1));
    expect(isSaved(readLibrary(store), 1)).toBe(false);
    expect(isSaved(readLibrary(store), 2)).toBe(true);
  });

  it("hold articles from dev.to and posts from Repeat, and open the right page", () => {
    const store = memory();
    toggleSaved(store, card(1));
    toggleSaved(store, { ...card(1), id: "1" }); // the same characters, but another article
    saveProgress(store, { ...card(1), id: "1" }, 0.5);
    expect(readLibrary(store).saved.map(({ id }) => pageOf(id))).toEqual(["/p/1", "/1"]);
    expect(progressOf(readLibrary(store), 1)).toBe(0);
    toggleSaved(store, card(1));
    expect(isSaved(readLibrary(store), "1")).toBe(true);
  });

  it("survive damaged storage", () => {
    for (const bad of ["{oops", "null", "[]", '{"saved":5}']) expect(readLibrary(memory(bad))).toEqual({ saved: [], reading: [] });
    const mixed = JSON.stringify({ saved: [null, { id: 1 }, card(3)], reading: [{ card: card(3), fraction: 9 }, { fraction: 0.5 }] });
    expect(readLibrary(memory(mixed))).toEqual({ saved: [card(3)], reading: [] });
  });

  it("report a full browser instead of pretending", () => {
    const full = { getItem: () => null, setItem: () => { throw new Error("full"); } };
    expect(() => toggleSaved(full, card(1))).toThrow();
  });
});

describe("reading progress", () => {
  let store: ReturnType<typeof memory>;
  beforeEach(() => void (store = memory()));

  it("keeps one place for each article and does not touch saved ones", () => {
    toggleSaved(store, card(1));
    saveProgress(store, card(1), 0.2);
    saveProgress(store, card(1), 0.6);
    expect(progressOf(readLibrary(store), 1)).toBe(0.6);
    expect(readLibrary(store).reading).toHaveLength(1);
    expect(isSaved(readLibrary(store), 1)).toBe(true);
  });

  it("offers only articles that were started and not finished", () => {
    [0, 0.4, 0.99].forEach((fraction, id) => saveProgress(store, card(id), fraction));
    expect(unfinished(readLibrary(store)).map((one) => one.card.id)).toEqual([1]);
  });

  it("is 0 at the top, 1 at the end, and 1 when everything fits", () => {
    expect(fractionRead(100, 2000, 800)).toBe(0);
    expect(fractionRead(-600, 2000, 800)).toBe(0.5);
    expect(fractionRead(-5000, 2000, 800)).toBe(1);
    expect(fractionRead(50, 500, 800)).toBe(1);
  });
});

describe("opening from dev.to", () => {
  it("understands links, numbers and usernames", () => {
    expect(pageFor(" https://dev.to/asha/my-post-1a2b?ref=x#comments ")).toBe("/asha/my-post-1a2b");
    expect(pageFor("dev.to/asha/")).toBe("/u/asha");
    expect(pageFor("@asha")).toBe("/u/asha");
    expect(pageFor("asha_01")).toBe("/u/asha_01");
    expect(pageFor("2295989")).toBe("/2295989");
  });

  it("refuses anything else", () => {
    for (const bad of ["", "https://example.com/asha/post", "two words", "javascript:alert(1)", "https://dev.to/a/b/c"]) {
      expect(pageFor(bad), bad).toBeNull();
    }
  });

  it("tells a missing article from a failed request", async () => {
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 404 }));
    await expect(getArticle("1")).rejects.toBeInstanceOf(NotFoundError);
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 500 }));
    await expect(getArticle("1")).rejects.not.toBeInstanceOf(NotFoundError);
    vi.unstubAllGlobals();
  });
});
