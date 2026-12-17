# Biniyam Negasa Portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Local development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Environment variables

Copy `.env.example` to `.env.local` to override competitive programming ratings displayed on the homepage.

| Variable | Default |
| --- | --- |
| `NEXT_PUBLIC_LEETCODE_STATS` | `1851` |
| `NEXT_PUBLIC_CODEFORCES_STATS` | `1554` |
| `NEXT_PUBLIC_ATCODER_STATS` | `1116` |
