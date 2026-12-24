import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAccount } from "../../lib/session";
import { SignIn } from "./SignIn";

// Asks for a sign-in in place of the page, so the person lands where they wanted to go.
// Another person who signs in gets a fresh page.
export const NeedsAccount = ({ children }: { children: ReactNode }) => {
  const account = useAccount();
  return account ? <div key={account.id}>{children}</div> : <SignIn />;
};

// Goes back to the page that sent the person here
export const SignInPage = () => {
  const { state } = useLocation();
  return <NeedsAccount><Navigate to={state?.from ?? "/me"} replace /></NeedsAccount>;
};
