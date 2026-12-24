import { useParams } from "react-router-dom";
import { getWriter } from "../../lib/api";
import { useLoad } from "../../lib/useLoad";
import { Page } from "../Site/Page";
import { PostList } from "./PostList";

// The public page of someone who writes on Repeat
export const WriterPage = () => {
  const { username = "" } = useParams();
  const { data: writer, error } = useLoad(username, getWriter);

  if (error) throw error; // shown by the error page of the route
  if (!writer) return <Page title="Writer"><p className="text-text-muted">Loading the writer...</p></Page>;

  return (
    <Page title={writer.name}>
      <h1 className="text-3xl font-bold break-words">{writer.name}</h1>
      <p className="mt-1 text-text-muted">@{writer.username}{writer.pronouns && ` · ${writer.pronouns}`}</p>
      {writer.bio && <p className="mt-6 whitespace-pre-wrap break-words text-text-secondary">{writer.bio}</p>}
      <h2 className="mt-12 mb-6 text-2xl font-bold">Posts</h2>
      <PostList key={writer.username} list={`u/${encodeURIComponent(writer.username)}`} empty="No posts yet." />
    </Page>
  );
};
