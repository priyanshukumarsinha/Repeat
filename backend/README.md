# Repeat API

To try it without any keys, see the [main README](../README.md).

## Put it online

It needs its own PostgreSQL database with the pgvector extension, for example from Prisma. Never use the database of another project.

1. Put two values in `backend/.env`. Git ignores this file.
   - `DATABASE_URL`: the Prisma Accelerate connection string
   - `DIRECT_URL`: the direct PostgreSQL connection string
2. Create the tables and publish the worker, which is named `repeat-api`:

   ```bash
   npm ci
   npx prisma generate --no-engine
   npx prisma migrate deploy
   npx wrangler login
   npm run deploy
   npx wrangler secret put DATABASE_URL
   npx wrangler secret put JWT_SECRET       # a new random text of 40 or more characters
   npx wrangler secret put GEMINI_API_KEY   # only for "Ask this blog"
   ```

3. In Vercel, set `VITE_API_URL` to the address of the worker followed by `/api/v1`, then publish the site again.

## Routes

All start with `/api/v1`. Routes marked "Yes" need an `Authorization: Bearer <token>` header. Lists return ten posts, and `?page=2` gets the next ten.

| Method | Route | What it does | Sign-in needed |
| --- | --- | --- | --- |
| POST | `/user/signup` | Create an account | No |
| POST | `/user/signin` | Sign in with an email or username | No |
| PUT | `/user/update` | Update your details | Yes |
| PUT | `/user/password` | Change your password | Yes |
| DELETE | `/user/delete` | Delete your account and everything in it | Yes |
| GET | `/user/u/:username` | Get a public profile | No |
| GET | `/blog/blogs` | List posts. `?q=` searches, `?tag=` picks a topic. | No |
| GET | `/blog/u/:username` | List a writer's posts | No |
| GET | `/blog/drafts` | List your drafts | Yes |
| GET | `/blog/b/:id` | Get one post. A draft opens only for its author. | No |
| POST | `/blog/create` | Create a post or a draft | Yes |
| PUT | `/blog` | Edit, publish or unpublish your post | Yes |
| DELETE | `/blog/:id` | Delete your post | Yes |
| GET, POST | `/blog/:id/like` | Check, add or take back your like | Yes |
| GET | `/blog/:id/comments` | List comments, newest first | No |
| POST | `/blog/:id/comment` | Add a comment | Yes |
| DELETE | `/blog/:id/comment/:commentId` | Delete your comment | Yes |
| POST | `/image` | Save a picture. The body is the file. | Yes |
| GET | `/image/:id` | Get a picture | No |
| POST | `/ask` | Answer a question from the posts, with sources | Yes |

## Security

- Passwords are hashed with PBKDF2-SHA-256 and a random salt for each person.
- A sign-in lasts 30 days. A wrong password and an unknown name get the same answer.
- Uploads are checked by their first bytes. SVG is refused, because it can contain code.
- The site shows Markdown without running any HTML in it, so a post cannot run code in a reader's browser.

## Ask this blog

`POST /api/v1/ask` answers a question from published posts and says which posts it used.

1. **Prepare.** Posts that are new or edited are cut into chunks of up to 1,000 characters. Gemini turns each chunk into 768 numbers (an embedding), which are saved in the `Chunk` table.
2. **Search.** The question becomes an embedding too. PostgreSQL finds the six closest chunks with the pgvector extension.
3. **Answer.** Gemini gets only those six chunks and must name the ones it used. An answer that names none is not shown.

Things to know:

- Posts are prepared when someone asks a question, ten posts at a time. The first question after many new posts is slower and may miss some of them.
- Drafts are never sent to Gemini. The `ReadablePost` view leaves them out.
- Each person can ask 20 questions a day, and everyone together 200. The time of a question is saved for a day, but not its text.
- Published post text and questions are sent to Google's Gemini API.
- Only the first 100,000 characters or so of a post are searched.
- A post can contain false claims or text that tries to steer the AI. The answer can repeat them, so it always links its sources.

### Score it on 20 questions

This asks the real Gemini about the sample posts in `eval/`. It uses its own temporary database and takes about four minutes.

```bash
read -rs GEMINI_API_KEY && export GEMINI_API_KEY   # paste your key, then press Enter
npm run eval
```

The set has 14 ordinary questions, one post that tries to trick the AI and five questions that must not be answered.
