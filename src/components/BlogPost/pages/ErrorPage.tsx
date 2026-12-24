import { Link, useRouteError } from "react-router-dom";
import { NotFoundError } from "../../../lib/devto";

// "It does not exist" and "it could not be loaded" need different actions, so say which one it is
export function ErrorPage({ what, from = "dev.to" }: { what: "article" | "author" | "post" | "writer"; from?: "dev.to" | "Repeat" }) {
  const isMissing = useRouteError() instanceof NotFoundError;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold">
        {isMissing ? `This ${what} does not exist on ${from}` : `The ${what} could not be loaded`}
      </h1>
      <p className="mt-4 max-w-md text-text-secondary">
        {isMissing ? "Check the link, or it may have been deleted." : `${from} did not answer. Check your connection and try again.`}
      </p>
      <div className="mt-8 flex gap-6 underline underline-offset-4">
        {!isMissing && <button type="button" className="underline cursor-pointer" onClick={() => window.location.reload()}>Try again</button>}
        <Link to="/">Back to Repeat</Link>
      </div>
    </div>
  );
}
