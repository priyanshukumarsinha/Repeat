# Repeat

A quiet reader for articles published on [dev.to](https://dev.to). Open any article by its dev.to number, or an author by username.

[Live site](https://repeat-seven.vercel.app)

> **Status: in progress.** Reading works. Saving articles is planned.

## What it does

- Opens an article in a clean page, with more articles below it
- Shows code blocks, images and YouTube videos inside articles
- Shows comments
- Shows an author's profile

There is no backend and no account. Articles come from the public dev.to API.

## Pages

| Address | Shows |
| --- | --- |
| `/` | Introduction and a sample article |
| `/:articleId` | One article |
| `/u/:username` | An author |

## Run it

You need Node.js 20 or later.

```bash
npm install
npm run dev
```

## Next

- Save articles and remember reading progress
- Tests with sample articles

The `docs/` folder holds early ideas for a much larger product. Most of it is not built.
