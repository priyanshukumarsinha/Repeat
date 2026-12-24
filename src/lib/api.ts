import { NotFoundError } from "./devto";
import { getToken, signOut, type Account } from "./session";

// Repeat's own API, for accounts and posts written here. Without an address the
// site still works as a reader for dev.to.
const API: string = import.meta.env.VITE_API_URL ?? "";
export const hasAccounts = API !== "";

// A post in a list. Only the post page gets the text.
export interface PostSummary {
  id: string;
  title: string;
  subHeading: string;
  tags: string[];
  published: boolean;
  authorId: string;
  authorName: string;
  authorUsername: string;
  publishDate: string;
  readTime: number;
  likesCount: number;
  commentCount: number;
}

export interface Post extends PostSummary {
  content: string; // Markdown
}

export interface PostInput {
  title: string;
  subHeading: string;
  content: string;
  published: boolean;
  tags: string[];
}

export type Writer = Pick<Account, "id" | "name" | "username" | "pronouns" | "bio">;

// The message is written for the reader
export class ApiError extends Error {}

const call = async <T>(method: string, path: string, body?: object, signal?: AbortSignal): Promise<T> => {
  const token = getToken();
  let response: Response;
  let reply;
  try {
    response = await fetch(`${API}${path}`, {
      method,
      signal,
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: body instanceof Blob ? body : body && JSON.stringify(body),
    });
    reply = await response.json();
  } catch {
    throw new ApiError("Repeat could not be reached. Check your connection and try again.");
  }
  if (response.ok) return reply.data;
  // the sign-in is too old, so ask again. A wrong password has no token yet.
  if (response.status === 401 && token && token === getToken()) signOut();
  const message = reply.message ?? "Something went wrong. Please try again.";
  throw response.status === 404 ? new NotFoundError(message) : new ApiError(message);
};

type Session = { token: string; account: Account };
const session = async (path: string, input: object): Promise<Session> => {
  const { token, user } = await call<{ token: string; user: Account }>("POST", path, input);
  return { token, account: user };
};

export const signUp = (input: { name: string; username: string; email: string; password: string }) => session("/user/signup", input);

// "login" is an email or a username
export const signIn = (login: string, password: string) =>
  session("/user/signin", { [login.includes("@") ? "email" : "username"]: login, password });

export const updateAccount = async (changes: Partial<Account>) =>
  (await call<{ user: Account }>("PUT", "/user/update", changes)).user;

export const changePassword = (oldPassword: string, newPassword: string) =>
  call("PUT", "/user/password", { oldPassword, newPassword });

export const deleteAccount = () => call("DELETE", "/user/delete");

export const getWriter = async (username: string, signal?: AbortSignal) =>
  (await call<{ user: Writer }>("GET", `/user/u/${encodeURIComponent(username)}`, undefined, signal)).user;

// "list" is the last part of the address, such as "blogs?page=2"
export const getPosts = (list: string, signal?: AbortSignal) =>
  call<{ blogs: PostSummary[]; hasMore: boolean }>("GET", `/blog/${list}`, undefined, signal);

export const getPost = async (id: string, signal?: AbortSignal) =>
  (await call<{ blog: Post }>("GET", `/blog/b/${encodeURIComponent(id)}`, undefined, signal)).blog;

export const createPost = (post: PostInput) => call<Post>("POST", "/blog/create", post);
export const updatePost = (id: string, post: PostInput) => call<Post>("PUT", "/blog", { id, ...post });
export const deletePost = (id: string) => call("DELETE", `/blog/${id}`);

// Saves a picture and returns its address
export const uploadPicture = async (picture: Blob) => (await call<{ url: string }>("POST", "/image", picture)).url;

export interface PostComment {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  publishDate: string;
}

export const getPostComments = async (postId: string, signal?: AbortSignal) =>
  (await call<{ comments: PostComment[] }>("GET", `/blog/${postId}/comments`, undefined, signal)).comments;

export const addComment = async (postId: string, comment: string) =>
  (await call<{ comment: PostComment }>("POST", `/blog/${postId}/comment`, { comment })).comment;

export const deleteComment = (postId: string, id: string) => call("DELETE", `/blog/${postId}/comment/${id}`);

export interface Like {
  liked: boolean;
  likesCount: number;
}

export const getLike = (postId: string, signal?: AbortSignal) => call<Like>("GET", `/blog/${postId}/like`, undefined, signal);
export const toggleLike = (postId: string) => call<Like>("POST", `/blog/${postId}/like`);

export interface Answer {
  answer: string | null; // null when no post holds the answer
  sources: { postId: string; title: string; authorName: string; excerpt: string }[];
}

export const askPosts = (question: string) => call<Answer>("POST", "/ask", { question });
