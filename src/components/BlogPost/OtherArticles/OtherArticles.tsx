import { Link } from "react-router-dom";
import { getArticlesBy, type Author } from "../../../lib/devto";
import { useLoad } from "../../../lib/useLoad";
import { BlogDiv } from "./BlogDiv";
import SectionTitle from "./SectionTitle";

// Up to five more articles by the same author. If they cannot be loaded, the section is left out.
export const OtherArticles = ({ author, currentId }: { author: Author; currentId: number }) => {
  const { data } = useLoad(author.username, getArticlesBy);
  const others = data?.filter(({ id }) => id !== currentId).slice(0, 5) ?? [];
  if (others.length === 0) return null;

  return (
    <div className="mt-20">
      <div className="flex items-baseline justify-between gap-4">
        <SectionTitle>More from {author.name}</SectionTitle>
        <Link to={`/u/${author.username}`} className="text-sm text-text-secondary underline underline-offset-4 shrink-0">
          View all
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {others.map(({ id, title, description }) => <BlogDiv key={id} to={`/${id}`} title={title} description={description} />)}
      </div>
    </div>
  );
};
