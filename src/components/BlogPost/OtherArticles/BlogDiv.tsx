import type { ReactNode } from "react";
import { MdArrowOutward } from "react-icons/md";
import { Link } from "react-router-dom";

interface BlogDivProps {
  to: string; // the page it opens
  title: string;
  description?: string;
  note?: string;
  children?: ReactNode; // buttons beside the link
}

export function BlogDiv({ to, title, description, note, children }: BlogDivProps) {
  return (
    <div className="w-full border border-border rounded-lg p-4 md:p-5 hover:border-text-muted transition-colors flex items-start gap-4 group">
      <Link to={to} className="flex flex-1 min-w-0 items-start justify-between gap-3">
        <div className="flex flex-col gap-2 min-w-0">
          <h3 className="font-semibold text-sm md:text-base text-text-primary line-clamp-2">{title}</h3>
          {description && <p className="text-xs md:text-sm text-text-secondary line-clamp-2">{description}</p>}
          {note && <p className="text-xs text-text-muted">{note}</p>}
        </div>
        <MdArrowOutward aria-hidden="true" className="shrink-0 mt-0.5 text-text-muted group-hover:text-text-primary" />
      </Link>
      {children}
    </div>
  );
}
