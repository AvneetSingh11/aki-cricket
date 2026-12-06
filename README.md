# Aki Cricket

An early attempt at a cricket guessing game in the style of Akinator, built with Next.js and the Gemini API. The newer, fuller version of the same idea is [googly-ai](https://github.com/AvneetSingh11/googly-ai).

This repo is incomplete. The `src/` folder was never uploaded, so `test-gemini.ts` can't find the Gemini client it imports and the app won't run as it is.

## Setup

```bash
npm install
```

Add a `.env.local` file with your own key. Keep it out of git:

```
GEMINI_API_KEY=your_key_here
```

Built with Next.js, React, TypeScript and Tailwind CSS.
