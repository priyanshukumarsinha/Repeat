import { useMemo } from "react";
import { getArticle } from "../../../lib/devto";
import { cardOf } from "../../../lib/library";
import { useLoad } from "../../../lib/useLoad";
import { OtherArticles } from "../OtherArticles/OtherArticles";
import { BlogAuthor } from "./BlogAuthor";
import { BlogContent } from "./BlogContent/BlogContent";
import { BlogTitle } from "./BlogTitle";
import { Comments } from "./Comments";
import { Reader } from "./Reader";
import { ReadingProgress } from "./ReadingProgress";

// An article from dev.to
export function BlogPost({ address }: { address: string }) {
  const { data: article, error } = useLoad(address, getArticle);
  const card = useMemo(() => (article ? cardOf(article) : null), [article]);

  if (error) throw error; // shown by the error page of the route

  return (
    <Reader card={card}>
      {article && card && (
        <>
          <BlogAuthor
            name={article.user.name}
            to={`/u/${article.user.username}`}
            picture={article.user.profile_image_90}
            date={article.published_at}
            minutes={article.reading_time_minutes}
          />
          <BlogTitle title={article.title} />
          <ReadingProgress key={article.id} card={card}>
            <BlogContent content={article.body_markdown} />
          </ReadingProgress>
          <Comments key={`comments-${article.id}`} article={article} />
          <OtherArticles key={`more-${article.id}`} author={article.user} currentId={article.id} />
        </>
      )}
    </Reader>
  );
}
