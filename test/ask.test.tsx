import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AskPage } from "../src/components/Posts/AskPage";

let reply: () => Response;
const send = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => reply());

beforeEach(() => {
  send.mockClear();
  vi.stubGlobal("fetch", send);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const ask = (question: string) => {
  render(<AskPage />, { wrapper: MemoryRouter });
  const box = screen.getByLabelText("Your question") as HTMLInputElement;
  fireEvent.change(box, { target: { value: question } });
  fireEvent.click(screen.getByRole("button", { name: "Ask" }));
  return box;
};

it("shows the answer as plain text and links the post it came from", async () => {
  const source = { postId: "p1", title: "Making tea", authorName: "Asha", excerpt: "Steep the tea" };
  reply = () => Response.json({ data: { answer: "Four <b>minutes</b>.", sources: [source] } });
  ask("  How long?  ");
  await screen.findByText("Four <b>minutes</b>.");
  expect(screen.getByRole("link", { name: /Making tea/ }).getAttribute("href")).toBe("/p/p1");
  expect(JSON.parse(String(send.mock.calls[0][1].body))).toEqual({ question: "How long?" });
});

it("says so when no post holds the answer", async () => {
  reply = () => Response.json({ data: { answer: null, sources: [] } });
  ask("Capital of France?");
  await screen.findByText(/No post answers this yet/);
});

it("keeps the question and gives the reason when it fails", async () => {
  reply = () => Response.json({ message: "The question limit for today is reached. Please try again tomorrow." }, { status: 429 });
  const box = ask("How long?");
  await screen.findByText(/limit for today is reached/);
  expect(box.value).toBe("How long?");
});

it("does not send a question that is too short", () => {
  ask(" a ");
  expect(send).not.toHaveBeenCalled();
});
