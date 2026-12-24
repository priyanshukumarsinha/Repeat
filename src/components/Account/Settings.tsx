import { useState, type FormEvent, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { changePassword, deleteAccount, updateAccount } from "../../lib/api";
import { accountChanged, signOut, useAccount } from "../../lib/session";
import { useAction } from "../../lib/useAction";
import { Field, inputStyle } from "../Site/Field";
import { Page } from "../Site/Page";
import { SolidButton } from "../Site/SolidButton";

interface SectionProps {
  title: string;
  action: string;
  done?: string; // what to say when it worked
  disabled?: boolean;
  onSave: () => Promise<unknown>;
  children: ReactNode;
}

// One form with its own button and its own message
const Section = ({ title, action, done, disabled, onSave, children }: SectionProps) => {
  const { busy, error, run } = useAction();
  const [isDone, setIsDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setIsDone(false);
    run(async () => {
      await onSave();
      setIsDone(true);
    });
  };

  return (
    <form onSubmit={submit} onChange={() => setIsDone(false)} className="mt-12 max-w-md space-y-5">
      <h2 className="text-xl font-semibold">{title}</h2>
      {children}
      {error && <p role="alert" className="text-sm text-error">{error}</p>}
      <p role="status" className="text-sm text-success empty:hidden">{isDone && done}</p>
      <SolidButton type="submit" disabled={busy || disabled}>{action}</SolidButton>
    </form>
  );
};

export const Settings = () => {
  const account = useAccount()!; // this page opens only for someone signed in
  const navigate = useNavigate();
  const [name, setName] = useState(account.name);
  const [username, setUsername] = useState(account.username);
  const [email, setEmail] = useState(account.email);
  const [pronouns, setPronouns] = useState(account.pronouns ?? "");
  const [bio, setBio] = useState(account.bio ?? "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");

  return (
    <Page title="Settings">
      <h1 className="text-3xl font-bold">Settings</h1>

      <Section title="Profile" action="Save profile" done="Saved." onSave={async () => accountChanged(await updateAccount({ name, username, email, pronouns, bio }))}>
        <Field label="Name" value={name} onChange={setName} autoComplete="name" required maxLength={60} />
        <Field label="Username" value={username} onChange={setUsername} autoComplete="username" autoCapitalize="none" required hint="Links to your old page stop working when you change this." />
        <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" required hint="You sign in with it. Readers do not see it." />
        <Field label="Pronouns" value={pronouns} onChange={setPronouns} maxLength={30} />
        <label className="block text-sm font-medium">
          Short bio
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} maxLength={500} rows={4} className={inputStyle} />
        </label>
      </Section>

      <Section
        title="Password"
        action="Change password"
        done="Password changed."
        onSave={async () => {
          await changePassword(oldPassword, newPassword);
          setOldPassword("");
          setNewPassword("");
        }}
      >
        <Field label="Old password" type="password" value={oldPassword} onChange={setOldPassword} autoComplete="current-password" required />
        <Field label="New password" type="password" value={newPassword} onChange={setNewPassword} autoComplete="new-password" minLength={6} required hint="At least 6 characters" />
      </Section>

      <Section
        title="Delete account"
        action="Delete my account"
        disabled={confirmation !== "delete"}
        onSave={async () => {
          await deleteAccount();
          await navigate("/"); // leave first, because this page needs an account
          signOut();
        }}
      >
        <p className="text-sm text-text-secondary">This deletes your account, posts, drafts, comments, likes and pictures. It cannot be undone.</p>
        <Field label="Type “delete” to confirm" value={confirmation} onChange={setConfirmation} autoCapitalize="none" />
      </Section>
    </Page>
  );
};
