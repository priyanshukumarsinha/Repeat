// Text that is not saved on the server yet. It stays in this browser, so a
// closed tab or an old sign-in never loses it. Each person has their own.
export interface Draft {
  title: string;
  subHeading: string;
  tags: string;
  content: string;
}

const keyOf = (accountId: string, postId: string) => `repeat_unsaved:${accountId}:${postId || "new"}`;

export const readUnsaved = (accountId: string, postId: string): Draft | null => {
  try {
    const draft = JSON.parse(localStorage.getItem(keyOf(accountId, postId)) ?? "null");
    const isDraft = draft && ["title", "subHeading", "tags", "content"].every((part) => typeof draft[part] === "string");
    return isDraft ? draft : null;
  } catch {
    return null;
  }
};

// Returns false when the browser could not keep it
export const keepUnsaved = (accountId: string, postId: string, draft: Draft | null) => {
  try {
    const key = keyOf(accountId, postId);
    if (draft) localStorage.setItem(key, JSON.stringify(draft));
    else localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
};
