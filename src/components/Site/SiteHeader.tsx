import { Link } from "react-router-dom";
import { hasAccounts } from "../../lib/api";
import { useAccount } from "../../lib/session";

const quiet = "text-sm text-text-secondary transition-colors hover:text-text-primary";

export const SiteHeader = () => {
  const account = useAccount();

  return (
    <header className="flex items-center justify-between gap-4 border-b border-border pb-6">
      <Link to="/" className="text-sm font-medium uppercase tracking-[0.24em] text-text-secondary transition-colors hover:text-text-primary">
        Repeat
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-5">
        {hasAccounts ? (
          <>
            <Link to="/write" className={quiet}>Write</Link>
            {account ? <Link to="/me" className={quiet}>Your posts</Link> : <Link to="/signin" className={quiet}>Sign in</Link>}
          </>
        ) : (
          <Link to="/2295989" className={quiet}>Sample article</Link>
        )}
      </nav>
    </header>
  );
};
