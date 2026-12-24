import { Page } from "../Site/Page";

const pages = {
  privacy: {
    title: "Privacy policy",
    sections: [
      ["What Repeat stores", "If you make an account: your name, username, email, a protected form of your password that cannot be read back, and your bio and pronouns if you add them. Also your posts, drafts, comments, likes and pictures."],
      ["What other people can see", "Your name, username, bio, pronouns, published posts, comments and the number of likes. Your email and drafts are not shown to readers."],
      ["What stays in your browser", "Saved articles, how far you read, text you have not saved yet, and your sign-in, for up to 30 days. Repeat does not use advertising or tracking cookies."],
      ["Who handles the data", "The site runs on Vercel, the server on Cloudflare and the database on Prisma. When someone uses “Ask this blog”, the question and parts of published posts go to Google Gemini to prepare the answer. Repeat keeps the time of a question for a day, to limit how many are asked, but not its words. Articles from dev.to load straight from dev.to, which can see that you opened them. A writer can show pictures and videos from other websites, and those websites can see that too."],
      ["Pictures you add", "Hidden details, such as the place where a photo was taken, are removed before a picture is uploaded."],
      ["Deleting your data", "You can delete a post at any time. Settings has a button that deletes your account and everything the server stores about you. Copies in the providers' backups may stay for a while."],
    ],
  },
  terms: {
    title: "Terms",
    sections: [
      ["What this is", "Repeat is a personal project, free to use. It comes as it is, without a promise that it will always be available. Keep a copy of anything important."],
      ["Your posts are yours", "You keep all rights to what you write. By publishing, you allow Repeat to store it, show it to readers and use it to answer questions in “Ask this blog”."],
      ["Articles from dev.to", "They belong to their authors. Repeat only shows them, and does not keep a copy."],
      ["What not to post", "Do not post anything illegal, hateful or harassing, other people's private information, or work that you do not have permission to share. Do not send spam or try to break the service."],
      ["Answers written by AI", "“Ask this blog” can be wrong. It links the posts it used, so check them before you rely on an answer."],
      ["Removing content", "Posts and accounts that break these rules can be removed."],
    ],
  },
};

export const Legal = ({ page }: { page: keyof typeof pages }) => {
  const { title, sections } = pages[page];
  return (
    <Page title={title}>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-text-muted">Last changed on 24 December 2026</p>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-8">
          <h2 className="font-semibold">{heading}</h2>
          <p className="mt-2 leading-7 text-text-secondary">{text}</p>
        </section>
      ))}
      <section className="mt-8">
        <h2 className="font-semibold">Questions</h2>
        <p className="mt-2 leading-7 text-text-secondary">
          Open an issue on <a href="https://github.com/priyanshukumarsinha/Repeat/issues" className="underline">GitHub</a>. Issues are public, so leave out private details.
        </p>
      </section>
    </Page>
  );
};
