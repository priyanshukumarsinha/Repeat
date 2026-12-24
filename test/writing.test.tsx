import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { NeedsAccount } from "../src/components/Account/NeedsAccount";
import { EditPage, WritePage } from "../src/components/Posts/WritePage";
import { getPost, signIn } from "../src/lib/api";
import { getToken, signedIn, signOut } from "../src/lib/session";

const asha = { id: "u1", name: "Asha", username: "asha", email: "asha@example.com", pronouns: null, bio: null };
const post = {
  id: "p1", title: "Old title", subHeading: "", content: "Old text", tags: ["tea"], published: true, authorId: "u1",
  authorName: "Asha", authorUsername: "asha", publishDate: "2026-12-24", readTime: 1, likesCount: 0, commentCount: 0,
};
let sent: { method: string; url: string; body: Record<string, unknown> }[];
let answer: (method: string, url: string) => { status?: number; data?: unknown; message?: string };

beforeEach(() => {
  localStorage.clear();
  sent = [];
  answer = () => ({ data: post });
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    sent.push({ method: init.method!, url, body: init.body ? JSON.parse(String(init.body)) : {} });
    const { status = 200, ...reply } = answer(init.method!, url);
    return Response.json(reply, { status });
  });
  signedIn({ token: "t", account: asha });
});
afterEach(() => {
  cleanup();
  signOut();
  vi.unstubAllGlobals();
});

const open = (path: string) => {
  const router = createMemoryRouter(
    [
      { path: "/write", element: <NeedsAccount><WritePage /></NeedsAccount> },
      { path: "/p/:id/edit", element: <NeedsAccount><EditPage /></NeedsAccount> },
      { path: "*", element: <p>Another page</p> },
    ],
    { initialEntries: [path] }
  );
  render(<RouterProvider router={router} />);
  return router;
};
const box = (label: string) => screen.getByLabelText(label) as HTMLInputElement;
const type = (label: string, value: string) => fireEvent.change(box(label), { target: { value } });
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));

it("publishes what was typed, once, and opens the post", async () => {
  const router = open("/write");
  type("Title", "Hello");
  type("Text", "**Hi**");
  press("Publish");
  press("Publish");
  await waitFor(() => expect(router.state.location.pathname).toBe("/p/p1"));
  expect(sent).toHaveLength(1);
  expect(sent[0]).toMatchObject({ method: "POST", url: "https://api.test/api/v1/blog/create", body: { title: "Hello", content: "**Hi**", published: true } });
});

it("keeps the text when saving fails, and after the page is closed", async () => {
  answer = () => ({ status: 400, message: "Write a title of at least 3 characters" });
  open("/write");
  type("Text", "A long story");
  press("Save as draft");
  await screen.findByText("Write a title of at least 3 characters");
  expect(box("Text").value).toBe("A long story");
  cleanup();
  open("/write");
  expect(box("Text").value).toBe("A long story");
  press("Start with an empty page");
  expect(box("Text").value).toBe("");
});

it("never shows one person's unsaved text to another", () => {
  open("/write");
  type("Text", "Asha's secret");
  cleanup();
  signedIn({ token: "t2", account: { ...asha, id: "u2" } });
  open("/write");
  expect(box("Text").value).toBe("");
});

it("asks for a new sign-in when the old one ends, and brings the text back", async () => {
  open("/write");
  type("Title", "Hello");
  answer = () => ({ status: 401, message: "Please sign in again" });
  press("Publish");
  await screen.findByRole("heading", { name: "Sign in" });
  answer = () => ({ data: { token: "new", user: asha } });
  type("Email or username", "asha");
  type("Password", "secret1");
  press("Sign in");
  await waitFor(() => expect(box("Title").value).toBe("Hello"));
});

it("edits only your own post", async () => {
  answer = () => ({ data: { blog: { ...post, authorId: "someone else" } } });
  open("/p/p1/edit");
  await screen.findByText("You can edit only your own posts.");
  expect(screen.queryByLabelText("Title")).toBeNull();
});

it("does not sign anyone out for a wrong password, and says when there is no connection", async () => {
  signOut();
  answer = () => ({ status: 401, message: "Wrong email, username or password" });
  await expect(signIn("asha", "nope")).rejects.toThrow("Wrong email");
  signedIn({ token: "t", account: asha });
  vi.stubGlobal("fetch", async () => { throw new TypeError("offline"); });
  await expect(getPost("p1")).rejects.toThrow("could not be reached");
  expect(getToken()).toBe("t");
});
