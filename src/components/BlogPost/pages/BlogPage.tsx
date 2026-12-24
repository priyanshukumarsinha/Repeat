import { useParams } from "react-router-dom";
import { BlogPost } from "../BlogPost/BlogPost";

export function BlogPage() {
  const { articleId, username, slug } = useParams();
  return <BlogPost address={articleId ?? `${username}/${slug}`} />;
}
