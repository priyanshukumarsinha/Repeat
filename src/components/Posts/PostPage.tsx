import { Link, useParams } from "react-router-dom";
import { getPost } from "../../lib/api";
import { useAccount } from "../../lib/session";
import { useLoad } from "../../lib/useLoad";
import { BlogContent } from "../BlogPost/BlogPost/BlogContent/BlogContent";
import { Page } from "../Site/Page";

// A post written on Repeat
export const PostPage = () => {
  const { id = "" } = useParams();
  const { data: post, error } = useLoad(id, getPost);
  const account = useAccount();

  if (error) throw error; // shown by the error page of the route
  if (!post) return <Page title="Post"><p className="text-text-muted">Loading the post...</p></Page>;

  const date = new Date(post.publishDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <Page title={post.title}>
      <p className="mb-8 text-sm text-text-muted">
        <Link to={`/w/${post.authorUsername}`} className="font-medium text-text-primary hover:underline">{post.authorName}</Link>
        {" · "}{post.published ? date : "Draft"} · {post.readTime} min read
        {account?.id === post.authorId && <>{" · "}<Link to={`/p/${post.id}/edit`} className="underline">Edit</Link></>}
      </p>
      <h1 className="text-3xl font-bold break-words">{post.title}</h1>
      {post.subHeading && <p className="mt-3 text-lg text-text-secondary">{post.subHeading}</p>}
      <div className="mt-10"><BlogContent content={post.content} /></div>
      {post.tags.length > 0 && <p className="mt-10 text-sm text-text-muted">{post.tags.map((tag) => `#${tag}`).join("  ")}</p>}
    </Page>
  );
};
