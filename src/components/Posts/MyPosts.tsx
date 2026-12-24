import { Link, useSearchParams } from "react-router-dom";
import { signOut, useAccount } from "../../lib/session";
import { Page } from "../Site/Page";
import { PostList } from "./PostList";

export const MyPosts = () => {
  const account = useAccount()!; // this page opens only for someone signed in
  const showDrafts = useSearchParams()[0].has("drafts");

  const tab = (label: string, to: string, isOpen: boolean) => (
    <Link to={to} aria-current={isOpen ? "page" : undefined} className={`pb-3 ${isOpen ? "border-b border-text-primary" : "text-text-secondary"}`}>
      {label}
    </Link>
  );

  return (
    <Page title="Your posts">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-3xl font-bold break-words min-w-0">{account.name}</h1>
        <div className="flex gap-5 text-sm text-text-secondary">
          <Link to={`/w/${account.username}`} className="hover:text-text-primary">Public page</Link>
          <Link to="/settings" className="hover:text-text-primary">Settings</Link>
          <button type="button" onClick={signOut} className="cursor-pointer hover:text-text-primary">Sign out</button>
        </div>
      </div>
      <nav aria-label="Your posts" className="mt-8 mb-6 flex gap-8 border-b border-border">
        {tab("Published", "/me", !showDrafts)}
        {tab("Drafts", "/me?drafts", showDrafts)}
      </nav>
      {showDrafts ? (
        <PostList key="drafts" list="drafts" empty="No drafts." />
      ) : (
        <PostList key="published" list={`u/${encodeURIComponent(account.username)}`} empty="You have not published anything yet." />
      )}
    </Page>
  );
};
