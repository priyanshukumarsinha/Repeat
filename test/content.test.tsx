import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { BlogComment } from "../src/components/BlogPost/BlogPost/BlogComment";
import { BlogContent } from "../src/components/BlogPost/BlogPost/BlogContent/BlogContent";

afterEach(cleanup);

it("shows code, videos and links, and leaves out the settings at the top", () => {
  const content = [
    "---", "title: Hidden", "---", "Hello", "",
    "```js", "const a = 1;", "```", "",
    "{% embed https://www.youtube.com/watch?t=5&v=abc-123 %}", "",
    "{% youtube xyz %}", "",
    "{% embed https://github.com/a/b %}",
  ].join("\n");
  const { container } = render(<BlogContent content={content} />);
  expect(container.textContent).not.toContain("Hidden");
  expect(container.textContent).toContain("const a = 1;");
  const videos = [...container.querySelectorAll("iframe")].map((frame) => frame.getAttribute("src")?.split("/").pop());
  expect(videos).toEqual(["abc-123", "xyz"]);
  expect(screen.getByRole("link").getAttribute("href")).toBe("https://github.com/a/b");
});

it("says so when an image is missing", () => {
  render(<BlogContent content="![A chart](https://x.test/none.png)" />);
  fireEvent.error(screen.getByAltText("A chart"));
  screen.getByText("Image not available: A chart");
});

it("does not run code from an article or a comment", () => {
  const { container } = render(
    <MemoryRouter>
      <BlogContent content={'<img src=x onerror="alert(1)">\n\n[link](javascript:alert(1))'} />
      <BlogComment comment={{ id_code: "1", user: {}, children: [], body_html: '<p>Hi<img src=x onerror="alert(1)"></p><script>alert(1)</script>' }} />
    </MemoryRouter>
  );
  expect(container.innerHTML).not.toMatch(/<script|<[^>]+onerror|href="javascript/);
  screen.getByText("Hi");
});
