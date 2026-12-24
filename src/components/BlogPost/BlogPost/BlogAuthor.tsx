import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface BlogAuthorProps {
  name: string;
  to: string; // the author's page
  picture?: string;
  date: string | null; // null for a draft
  minutes: number;
  children?: ReactNode; // links beside the date
}

export function BlogAuthor({ name, to, picture, date, minutes, children }: BlogAuthorProps) {
  const day = date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Draft";

  return (
    <div className="mb-8 flex items-center gap-3">
      {picture ? (
        <img src={picture} alt="" className="h-11 w-11 rounded-full ring-1 ring-border" />
      ) : (
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface font-semibold uppercase ring-1 ring-border">
          {[...name][0]}
        </span>
      )}
      <div className="min-w-0">
        <Link to={to} className="font-medium text-text-primary hover:underline break-words">
          {name}
        </Link>
        <p className="text-sm text-text-muted">
          {day} · {minutes} min read{children}
        </p>
      </div>
    </div>
  );
}
