# runreachyrun.com

The site at [www.runreachyrun.com](https://www.runreachyrun.com): a build log for my Reachy Mini Lite robot and the apps I write for it. It's a Next.js app on Vercel. A push to `main` puts it live.

## Run it

You need Node 22.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Where things are

| Folder | What's in it |
|--------|--------------|
| `src/content/` | the words: apps, journal, blog, timeline and Claude sessions |
| `src/app/` | the pages, and the chat and GitHub endpoints |
| `src/lib/rag/` | the search behind the chat |
| `public/data/` | the text and vectors that search reads |

## The chat

It needs `OPENROUTER_API_KEY`. Without one, the site works and the chat says it isn't set up. Each visitor can ask 15 questions in 10 minutes.

After you change the words in `src/content/`, rebuild its search data:

```bash
npx tsx scripts/extract-content.ts
python scripts/embed.py   # needs sentence-transformers and a Mac with Apple silicon
```
