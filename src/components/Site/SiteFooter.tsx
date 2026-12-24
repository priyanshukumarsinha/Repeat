import { Link } from "react-router-dom";
import { hasAccounts } from "../../lib/api";

export const SiteFooter = () => (
  <footer className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-text-secondary">
    <p>Articles belong to their authors. Those from dev.to come from its public API.</p>
    {hasAccounts && (
      <nav aria-label="Legal" className="flex gap-5">
        <Link to="/privacy" className="hover:text-text-primary">Privacy</Link>
        <Link to="/terms" className="hover:text-text-primary">Terms</Link>
      </nav>
    )}
  </footer>
);
