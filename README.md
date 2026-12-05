# Aki Cricket

An early version of a cricket guessing game built with Next.js and the Gemini API, in the style of Akinator. The more complete version of the idea lives in [googly-ai](https://github.com/AvneetSingh11/googly-ai).

> **Status:** partial upload. The `src/` folder (including `src/ai/gemini-client`, which `test-gemini.ts` imports) is not in this repo, so the app will not run as it stands.

## Tech stack

Next.js, React, TypeScript, Tailwind CSS, Google Gemini.

## Setup

```bash
npm install
```

Create a `.env.local` file with your own key (never commit it):

```
GEMINI_API_KEY=your_key_here
```

Note: `.env.local` is ignored by `.gitignore`, but an earlier commit added one to this repo. Remove it from tracking (`git rm --cached .env.local`) and rotate any key that was in it.
