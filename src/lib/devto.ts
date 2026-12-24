// Reads the public dev.to API. Nothing here needs an account.
const API = "https://dev.to/api";

export interface Author {
  name: string;
  username: string;
  profile_image_90: string;
}

export interface ArticleSummary {
  id: number;
  title: string;
  description: string;
  published_at: string;
  reading_time_minutes: number;
  url: string;
  user: Author;
}

export interface Article extends ArticleSummary {
  body_markdown: string;
}

export interface Comment {
  id_code: string;
  body_html: string;
  user: Partial<Author>;
  children: Comment[];
}

export interface Profile {
  name: string;
  username: string;
  summary: string | null;
  location: string | null;
  website_url: string | null;
  joined_at: string;
  github_username: string | null;
  profile_image: string;
}

export class NotFoundError extends Error {}

const get = async <T>(path: string, signal?: AbortSignal): Promise<T> => {
  const response = await fetch(`${API}${path}`, { signal });
  if (response.status === 404) throw new NotFoundError("Not found");
  if (!response.ok) throw new Error(`dev.to answered with ${response.status}`);
  return response.json();
};

// "address" is an article number, or an author and a slug such as "asha/my-post-1a2b"
export const getArticle = (address: string, signal?: AbortSignal) => get<Article>(`/articles/${address}`, signal);

export const getComments = (articleId: number, signal?: AbortSignal) => get<Comment[]>(`/comments?a_id=${articleId}`, signal);

// Newest first
export const getArticlesBy = async (username: string, signal?: AbortSignal) => {
  const articles = await get<ArticleSummary[]>(`/articles?username=${encodeURIComponent(username)}&per_page=100`, signal);
  return articles.sort((a, b) => b.published_at.localeCompare(a.published_at));
};

export const getProfile = (username: string, signal?: AbortSignal) =>
  get<Profile>(`/users/by_username?url=${encodeURIComponent(username)}`, signal);

// Turns what someone pasted into a page of this site, or null when it is not clear.
// Accepts a dev.to link, an article number, or a username with or without @.
export const pageFor = (typed: string): string | null => {
  const text = typed.trim();
  if (/^\d+$/.test(text)) return `/${text}`;
  const path = text.replace(/^https?:\/\//i, "").replace(/^(www\.)?dev\.to\//i, "/").replace(/[?#].*$/, "").replace(/\/$/, "");
  const article = /^\/([a-z0-9_]+)\/([a-z0-9-]+)$/i.exec(path);
  if (article) return `/${article[1]}/${article[2]}`;
  const author = /^[/@]?([a-z0-9_]+)$/i.exec(path);
  return author ? `/u/${author[1]}` : null;
};
