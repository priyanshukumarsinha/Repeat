import { useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { inputStyle } from "../Site/Field";
import { Page } from "../Site/Page";
import { SolidButton } from "../Site/SolidButton";
import { PostList } from "./PostList";

// Everything published on Repeat, with a search
export const PostsPage = () => {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const tag = params.get("tag") ?? "";

  return (
    <Page title={tag ? `#${tag}` : "Posts"}>
      <h1 className="text-3xl font-bold break-words">{tag ? `#${tag}` : "Written on Repeat"}</h1>
      <p className="mt-3 text-text-secondary">Looking for one fact? <Link to="/ask" className="underline">Ask this blog</Link>.</p>
      {tag && <Link to="/posts" className="mt-3 inline-block text-sm text-text-secondary underline">All posts</Link>}
      {!tag && <Search key={q} start={q} onSearch={(text) => setParams(text ? { q: text } : {})} />}
      <div className="mt-8">
        <PostList key={params.toString()} list="blogs" filter={{ q, tag }} empty={q || tag ? "No posts match." : "Nothing is published yet."} />
      </div>
    </Page>
  );
};

const Search = ({ start, onSearch }: { start: string; onSearch: (text: string) => void }) => {
  const [text, setText] = useState(start);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(text.trim());
  };

  return (
    <form role="search" onSubmit={submit} className="mt-6 flex gap-3">
      <input type="search" value={text} onChange={(e) => setText(e.target.value)} aria-label="Search posts" placeholder="Title, topic or writer" maxLength={100} className={`${inputStyle} min-w-0`} />
      <SolidButton type="submit" className="mt-1">Search</SolidButton>
    </form>
  );
};
