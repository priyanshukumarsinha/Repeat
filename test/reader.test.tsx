import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { BlogPage } from "../src/components/BlogPost/pages/BlogPage";
import { ErrorPage } from "../src/components/BlogPost/pages/ErrorPage";
import { HomePage } from "../src/components/BlogPost/pages/HomePage";
import { PostPage } from "../src/components/Posts/PostPage";
import { readLibrary } from "../src/lib/library";
import { signedIn, signOut } from "../src/lib/session";

const ravi = { id: "u2", name: "Ravi", username: "ravi", email: "ravi@example.com", pronouns: null, bio: null };
const post = {
  id: "p1", title: "Making tea", subHeading: "Slowly", content: "Steep the **tea**.", tags: ["tea"], published: true, authorId: "u1",
  authorName: "Asha", authorUsername: "asha", publishDate: "2026-12-24", readTime: 1, likesCount: 4, commentCount: 1,
};
const comment = { id: "c1", content: "<b>Nice</b>", authorId: "u1", authorName: "Asha", publishDate: "2026-12-24" };
const article = {
  id: 7, title: "From dev.to", description: "", published_at: "2026-01-01T00:00:00Z", reading_time_minutes: 2, url: "https://dev.to/a/b",
  body_markdown: "Hello from dev", user: { name: "Dev", username: "dev", profile_image_90: "https://x.test/a.png" },
};
let replies: Record<string, unknown>; // by the start of "METHOD address"

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = () => {}; // not in jsdom
  replies = {
    "GET https://api.test/api/v1/blog/b/p1": { data: { blog: post } },
    "GET https://api.test/api/v1/blog/p1/comments": { data: { comments: [comment] } },
    "GET https://api.test/api/v1/blog/p1/like": { data: { liked: false, likesCount: 4 } },
    "GET https://api.test/api/v1/blog/u/asha": { data: { blogs: [post], hasMore: false } },
    "GET https://api.test/api/v1/blog/blogs": { data: { blogs: [post], hasMore: false } },
    "GET https://dev.to/api/articles/7": article,
    "GET https://dev.to/api/articles?": [article],
    "GET https://dev.to/api/comments": [],
  };
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    const call = `${init?.method ?? "GET"} ${url}`;
    const key = Object.keys(replies).find((start) => call.startsWith(start));
    return key ? Response.json(replies[key]) : Response.json({ message: "Post not found" }, { status: 404 });
  });
});
afterEach(() => {
  cleanup();
  signOut();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const open = (path: string) => {
  const router = createMemoryRouter(
    [
      { path: "/", element: <HomePage /> },
      { path: "/:articleId", element: <BlogPage /> },
      { path: "/p/:id", element: <PostPage />, errorElement: <ErrorPage what="post" from="Repeat" /> },
      { path: "/signin", element: <p>Sign in here</p> },
    ],
    { initialEntries: [path] }
  );
  render(<RouterProvider router={router} />);
  return router;
};

it("saves a post and an article in one list, and each opens its own page", async () => {
  open("/p/p1");
  await screen.findByRole("heading", { name: "Making tea" });
  fireEvent.click(screen.getByRole("button", { name: "Save for later" }));
  cleanup();
  open("/7");
  await screen.findByRole("heading", { name: "From dev.to" });
  fireEvent.click(screen.getByRole("button", { name: "Save for later" }));
  expect(readLibrary(localStorage).saved.map(({ id }) => id)).toEqual([7, "p1"]);
  cleanup();
  open("/");
  const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(links).toEqual(expect.arrayContaining(["/7", "/p/p1"]));
});

it("shows a comment as plain text, adds one, and deletes only your own", async () => {
  signedIn({ token: "t", account: ravi });
  open("/p/p1");
  await screen.findByText("<b>Nice</b>");
  expect(screen.queryByRole("button", { name: "Delete" })).toBeNull();
  replies["POST https://api.test/api/v1/blog/p1/comment"] = { data: { comment: { ...comment, id: "c2", content: "Thanks", authorId: "u2" } } };
  fireEvent.change(screen.getByLabelText("Your comment"), { target: { value: "Thanks" } });
  fireEvent.click(screen.getByRole("button", { name: "Comment" }));
  await screen.findByText("Thanks");
  screen.getByText("Comments (2)");
  replies["DELETE https://api.test/api/v1/blog/p1/comment/c2"] = {};
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));
  await waitFor(() => expect(screen.queryByText("Thanks")).toBeNull());
});

it("shows the server's number of likes, and asks a guest to sign in", async () => {
  const router = open("/p/p1");
  fireEvent.click(await screen.findByRole("button", { name: "Like, 4 so far" }));
  expect(router.state.location).toMatchObject({ pathname: "/signin", state: { from: "/p/p1" } });
  cleanup();
  signedIn({ token: "t", account: ravi });
  open("/p/p1");
  replies["POST https://api.test/api/v1/blog/p1/like"] = { data: { liked: true, likesCount: 9 } };
  fireEvent.click(await screen.findByRole("button", { name: "Like, 4 so far" }));
  expect((await screen.findByRole("button", { name: "Like, 9 so far" })).getAttribute("aria-pressed")).toBe("true");
});

it("keeps likes and comments away from a draft", async () => {
  replies["GET https://api.test/api/v1/blog/b/p1"] = { data: { blog: { ...post, published: false } } };
  open("/p/p1");
  await screen.findByText(/Draft/);
  expect(screen.queryByRole("button", { name: /Like/ })).toBeNull();
  expect(screen.queryByText(/^Comments/)).toBeNull();
});

it("says that a post is gone, and names Repeat and not dev.to", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {}); // React reports the error too
  open("/p/other");
  await screen.findByText("This post does not exist on Repeat");
});
