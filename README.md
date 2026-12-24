# Repeat

A quiet reader for articles published on [dev.to](https://dev.to). Open any article by its dev.to number, or an author by username.

[Live site](https://repeat-seven.vercel.app)

> **Status: in progress.** Reading, saving and reading progress work.

## What it does

- Opens an article from a dev.to link, or an author from a username
- Saves articles, and remembers how far you read
- Shows code blocks, images and YouTube videos inside articles
- Shows comments. To reply, it links to dev.to
- Shows an author's profile and articles
- Can be installed from the browser

There is no backend and no account. Articles come from the public dev.to API. Saved articles and progress stay in your browser, so clearing its data removes them.

## Pages

| Address | Shows |
| --- | --- |
| `/` | Search box, unfinished and saved articles |
| `/:articleId` | One article, by its number |
| `/:username/:slug` | One article, with the same path as on dev.to |
| `/u/:username` | An author |

## Run it

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

Run `npm test` for the tests and `npm run lint` for the code check.

The `docs/` folder holds early ideas for a much larger product. Most of it is not built.
