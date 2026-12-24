import { useSyncExternalStore } from "react";

export interface Account {
  id: string;
  name: string;
  username: string;
  email: string;
  pronouns: string | null;
  bio: string | null;
}

interface Session {
  token: string;
  account: Account;
}

const KEY = "repeat_session";

const read = (): Session | null => {
  try {
    const session = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return session?.token && session.account?.id ? session : null;
  } catch {
    return null;
  }
};

let session = read();
const listeners = new Set<() => void>();

const change = (next: Session | null) => {
  session = next;
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next));
    else localStorage.removeItem(KEY);
  } catch {
    // the person stays signed in until the page is closed
  }
  listeners.forEach((tell) => tell());
};

export const getToken = () => session?.token;
export const signedIn = (next: Session) => change(next);
export const signOut = () => change(null);
export const accountChanged = (account: Account) => session && change({ ...session, account });

const subscribe = (tell: () => void) => {
  // signing in or out in another tab counts here too
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    session = read();
    tell();
  };
  listeners.add(tell);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(tell);
    window.removeEventListener("storage", onStorage);
  };
};

// The person who is signed in, or null
export const useAccount = () => useSyncExternalStore(subscribe, () => session?.account ?? null);
