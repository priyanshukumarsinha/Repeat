import type { PostSummary } from "../../lib/api";
import { BlogDiv } from "../BlogPost/OtherArticles/BlogDiv";

// A draft opens in the editor, a published post in the reader
export const PostCard = ({ post }: { post: PostSummary }) => (
  <BlogDiv
    to={post.published ? `/p/${post.id}` : `/p/${post.id}/edit`}
    title={post.title}
    description={post.subHeading}
    note={post.published ? `${post.authorName} · ${post.readTime} min read` : `Draft · ${post.readTime} min read`}
  />
);
