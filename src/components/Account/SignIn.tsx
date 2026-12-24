import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { hasAccounts, signIn, signUp } from "../../lib/api";
import { signedIn } from "../../lib/session";
import { useAction } from "../../lib/useAction";
import { Field } from "../Site/Field";
import { Page } from "../Site/Page";
import { SolidButton } from "../Site/SolidButton";

export const SignIn = () => {
  const [isNew, setIsNew] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [login, setLogin] = useState(""); // an email, or also a username when signing in
  const [password, setPassword] = useState("");
  const { busy, error, run } = useAction();
  const title = isNew ? "Make an account" : "Sign in";

  if (!hasAccounts) {
    return <Page title="Accounts"><p className="text-text-secondary">Accounts are not open yet. You can read and save articles without one.</p></Page>;
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    run(async () => signedIn(await (isNew ? signUp({ name, username, email: login, password }) : signIn(login, password))));
  };

  return (
    <Page title={title}>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-text-secondary">You need an account to write or to ask this blog. Reading and saving articles needs none.</p>
      <form onSubmit={submit} className="mt-8 max-w-md space-y-5">
        {isNew && (
          <>
            <Field label="Name" value={name} onChange={setName} autoComplete="name" required maxLength={60} />
            <Field label="Username" value={username} onChange={setUsername} autoComplete="username" autoCapitalize="none" required hint="3 to 30 letters, numbers, dots, dashes or underscores" />
          </>
        )}
        <Field
          key={isNew ? "email" : "login"}
          label={isNew ? "Email" : "Email or username"}
          type={isNew ? "email" : "text"}
          value={login}
          onChange={setLogin}
          autoComplete={isNew ? "email" : "username"}
          autoCapitalize="none"
          required
        />
        <Field
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete={isNew ? "new-password" : "current-password"}
          minLength={isNew ? 6 : undefined}
          hint={isNew ? "At least 6 characters. It cannot be reset by email yet, so keep it safe." : undefined}
          required
        />
        {isNew && (
          <p className="text-sm text-text-muted">
            By making an account you agree to the <Link to="/terms" className="underline">terms</Link> and the <Link to="/privacy" className="underline">privacy policy</Link>.
          </p>
        )}
        {error && <p role="alert" className="text-sm text-error">{error}</p>}
        <SolidButton type="submit" disabled={busy}>{busy ? "Please wait..." : title}</SolidButton>
      </form>
      <p className="mt-8 text-sm text-text-secondary">
        {isNew ? "Already have an account?" : "New here?"}{" "}
        <button type="button" onClick={() => setIsNew(!isNew)} className="cursor-pointer underline">{isNew ? "Sign in" : "Make an account"}</button>
      </p>
    </Page>
  );
};
