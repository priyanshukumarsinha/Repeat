import { Link } from "react-router-dom";
import type { ArticleSummary } from "../../../lib/devto";

export function BlogAuthor({ article }: { article: ArticleSummary }) {
  const { user, published_at, reading_time_minutes } = article;
  const date = new Date(published_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="mb-8 flex items-center gap-3">
      <img src={user.profile_image_90} alt="" className="h-11 w-11 rounded-full ring-1 ring-border" />
      <div>
        <Link to={`/u/${user.username}`} className="font-medium text-text-primary hover:underline">
          {user.name}
        </Link>
        <p className="text-sm text-text-muted">
          {date} · {reading_time_minutes} min read
        </p>
      </div>
    </div>
  );
}
