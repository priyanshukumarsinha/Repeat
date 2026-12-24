import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { getPost, getPosts } from "../../lib/api";
import { cardOfPost } from "../../lib/library";
import { useAccount } from "../../lib/session";
import { useLoad } from "../../lib/useLoad";
import { BlogAuthor } from "../BlogPost/BlogPost/BlogAuthor";
import { BlogContent } from "../BlogPost/BlogPost/BlogContent/BlogContent";
import { BlogTitle } from "../BlogPost/BlogPost/BlogTitle";
import { Reader } from "../BlogPost/BlogPost/Reader";
import { ReadingProgress } from "../BlogPost/BlogPost/ReadingProgress";
import SectionTitle from "../BlogPost/OtherArticles/SectionTitle";
import { LikeButton } from "./LikeButton";
import { PostCard } from "./PostCard";
import { PostComments } from "./PostComments";

// A post written on Repeat, in the same reader as an article from dev.to
export const PostPage = () => {
  const { id = "" } = useParams();
  const { data: post, error } = useLoad(id, getPost);
  const card = useMemo(() => (post ? cardOfPost(post) : null), [post]);
  const account = useAccount();

  if (error) throw error; // shown by the error page of the route

  return (
    <Reader card={card}>
      {post && card && (
        <>
          <BlogAuthor name={post.authorName} to={`/w/${post.authorUsername}`} date={post.published ? post.publishDate : null} minutes={post.readTime}>
            {account?.id === post.authorId && <>{" · "}<Link to={`/p/${post.id}/edit`} className="underline">Edit</Link></>}
          </BlogAuthor>
          <BlogTitle title={post.title} />
          {post.subHeading && <p className="-mt-6 mb-10 text-lg text-text-secondary">{post.subHeading}</p>}
          <ReadingProgress key={post.id} card={card}>
            <BlogContent content={post.content} />
          </ReadingProgress>
          {post.tags.length > 0 && (
            <p className="mt-10 flex flex-wrap gap-3 text-sm text-text-muted">
              {post.tags.map((tag) => <Link key={tag} to={`/posts?tag=${encodeURIComponent(tag)}`} className="hover:text-text-primary">#{tag}</Link>)}
            </p>
          )}
          {post.published && (
            <>
              {/* another person who signs in on this page has their own like */}
              <LikeButton key={`like-${post.id}-${account?.id}`} post={post} />
              <PostComments key={`comments-${post.id}`} postId={post.id} />
              <MoreByWriter key={`more-${post.id}`} name={post.authorName} username={post.authorUsername} currentId={post.id} />
            </>
          )}
        </>
      )}
    </Reader>
  );
};

// Up to five more. If they cannot be loaded, the section is left out.
const MoreByWriter = ({ name, username, currentId }: { name: string; username: string; currentId: string }) => {
  const { data } = useLoad(`u/${encodeURIComponent(username)}`, getPosts);
  const others = data?.blogs.filter(({ id }) => id !== currentId).slice(0, 5) ?? [];
  if (others.length === 0) return null;

  return (
    <div className="mt-20">
      <SectionTitle>More from {name}</SectionTitle>
      <div className="grid gap-4">{others.map((post) => <PostCard key={post.id} post={post} />)}</div>
    </div>
  );
};
