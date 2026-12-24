# Repeat

A quiet place to read and write. Open any article from [dev.to](https://dev.to), or write your own.

[Live site](https://repeat-seven.vercel.app)

> **Status: in progress.** The live site is the dev.to reader. Accounts and writing are built, but their server is not online yet.

## What it does

**Read, without an account**

- Opens an article from a dev.to link, or an author from a username
- Shows posts written on Repeat in the same reader, with search and topics
- Saves articles, and remembers how far you read. Both stay in your browser, so clearing its data removes them.
- Shows code blocks, images, YouTube videos and comments
- Can be installed from the browser

**Write, with an account**

- Write in Markdown with a preview, pictures and up to five topics
- Keep private drafts, publish, edit, or move a post back to drafts
- Text that is not saved yet survives a closed tab
- Ask this blog: get an answer taken only from published posts, with links to the posts it used
- Like and comment on posts written here
- Change your details or password, or delete the account with everything in it

## Try it on your computer

You need Node.js 22 or later. No keys or database are needed.

```bash
cd backend
npm install
npm run demo        # the API with sample posts, forgotten when it stops
```

In a second terminal, in the main folder:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Sign in as `demo` with the password `demo123`. Only "Ask this blog" needs a `GEMINI_API_KEY`. Without `.env.local`, only the dev.to reader is shown.

## How it is built

| Part | Built with |
| --- | --- |
| Site | React, TypeScript, Tailwind CSS, Vite |
| API, in `backend/` | Hono on Cloudflare Workers, Zod |
| Database | PostgreSQL with Prisma ORM and Prisma Accelerate |
| AI | Gemini for embeddings and answers, pgvector for search |
| Tests | Vitest, with a real PostgreSQL (PGlite) for the API |

The API began as a copy of the one in [Vichaar](https://github.com/priyanshukumarsinha/Vichaar), an earlier project. The two are separate: each has its own code, database, accounts and keys.

## Pages

| Address | Shows |
| --- | --- |
| `/` | Search box, unfinished and saved articles |
| `/:articleId` or `/:username/:slug` | An article from dev.to |
| `/u/:username` | An author on dev.to |
| `/posts` | Everything written on Repeat, with a search |
| `/p/:id` | A post written on Repeat |
| `/w/:username` | A writer on Repeat |
| `/ask` | Ask this blog |
| `/write`, `/me`, `/settings` | Writing, your posts and your account |

## Tests

Run `npm test` and `npm run lint` in the main folder, and `npm test` in `backend`. GitHub runs them on every pull request.

## Put the API online

[backend/README.md](backend/README.md) has the steps.

## Limits

- "Ask this blog" reads only posts written on Repeat, not dev.to articles. It has not been tested with the real Gemini yet, so there is no quality score.
- There is no "forgot password" email. An account without its password cannot be opened.
- Pictures are kept in the database, at up to 500 KB each after the browser shrinks them. GIFs lose their movement.
- Nothing slows down repeated password guesses yet, apart from Cloudflare's own protection.

The `docs/` folder holds early ideas for a much larger product. Most of it is not built.
