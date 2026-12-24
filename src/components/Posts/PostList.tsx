import { useState } from "react";
import { getPosts } from "../../lib/api";
import { useLoad } from "../../lib/useLoad";
import { PostCard } from "./PostCard";

interface PostListProps {
  list: string; // such as "blogs" or "drafts"
  filter?: { q?: string; tag?: string };
  empty: string;
  page?: number;
}

// Ten posts and a button for the next ten, which are another list like this one
export const PostList = ({ list, filter, empty, page = 1 }: PostListProps) => {
  const { data, error } = useLoad(`${list}?${new URLSearchParams({ ...filter, page: String(page) })}`, getPosts);
  const [more, setMore] = useState(false);

  if (error) return <p role="alert" className="text-text-muted">{error.message}</p>;
  if (!data) return <p className="text-text-muted">Loading...</p>;
  if (data.blogs.length === 0) return <p className="text-text-muted">{empty}</p>;

  return (
    <div className="grid gap-4">
      {data.blogs.map((post) => <PostCard key={post.id} post={post} />)}
      {data.hasMore &&
        (more ? (
          <PostList list={list} filter={filter} empty="No more posts." page={page + 1} />
        ) : (
          <button type="button" onClick={() => setMore(true)} className="cursor-pointer justify-self-center py-3 text-sm text-text-secondary underline underline-offset-4">
            Show more
          </button>
        ))}
    </div>
  );
};
