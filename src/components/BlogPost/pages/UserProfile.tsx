import { Link, ScrollRestoration, useParams } from "react-router-dom";
import { getArticlesBy, getProfile } from "../../../lib/devto";
import { useLoad } from "../../../lib/useLoad";
import { BlogDiv } from "../OtherArticles/BlogDiv";

const load = async (username: string, signal: AbortSignal) => {
  const [profile, articles] = await Promise.all([getProfile(username, signal), getArticlesBy(username, signal)]);
  return { profile, articles };
};

export const UserProfile = () => {
  const { username = "" } = useParams();
  const { data, error } = useLoad(username, load);

  if (error) throw error; // shown by the error page of the route
  if (!data) return <p className="max-w-3xl mx-auto px-4 py-20 text-text-muted">Loading the author...</p>;

  const { profile, articles } = data;
  // people type this address themselves, so accept only ordinary web links
  const website = profile.website_url && /^https?:\/\//i.test(profile.website_url) ? profile.website_url : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <ScrollRestoration />
      <Link to="/" className="text-sm text-text-secondary hover:text-text-primary">← Repeat</Link>
      <div className="flex items-center gap-4 mt-8">
        <img src={profile.profile_image} alt="" className="h-20 w-20 rounded-full ring-1 ring-border" />
        <div className="min-w-0">
          <h1 className="text-3xl font-bold break-words">{profile.name}</h1>
          <p className="text-text-muted">@{profile.username}</p>
        </div>
      </div>
      {profile.summary && <p className="mt-6 text-text-secondary">{profile.summary}</p>}
      <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
        {profile.location && <span>{profile.location}</span>}
        <span>Joined {profile.joined_at}</span>
        {website && <a href={website} target="_blank" rel="noopener noreferrer" className="underline">Website</a>}
        {profile.github_username && (
          <a href={`https://github.com/${encodeURIComponent(profile.github_username)}`} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
        )}
      </p>

      <h2 className="mt-12 mb-6 text-2xl font-bold">Articles ({articles.length === 100 ? "latest 100" : articles.length})</h2>
      {articles.length === 0 && <p className="text-text-muted">No articles yet.</p>}
      <div className="grid gap-4">
        {articles.map(({ id, title, description, reading_time_minutes }) => (
          <BlogDiv key={id} to={`/${id}`} title={title} description={description} note={`${reading_time_minutes} min read`} />
        ))}
      </div>
    </div>
  );
};
