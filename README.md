# Bonjour 2.0

Premium French-learning platform for adults.

> Can the learner do something in French today that they could not do before?

## Live demo

https://mahmoud2004540.github.io/bonjour/en/

## What works now

- Interface in English, French and Arabic (RTL), light and dark
- Placement → profile → dashboard → sequential path, A1 to C2 (full syllabus for A1, A2 and B1)
- Vocabulary with spaced review, grammar, listening, writing, pronunciation, DELF/DALF mock exams
- Accounts and progress sync when Supabase keys are set (`supabase/README.md`); otherwise
  progress stays on the device, with backup in Settings

## What is not claimed as working

- Certified pronunciation scoring (browser estimate only)
- AI tutoring (quick help uses ready-made answers), payments, human review
- Recorded audio (browser speech synthesis is used)

## Stack

Next.js 15 · TypeScript · Tailwind · next-intl · Static export (GitHub Pages)

## Add a language

1. `src/i18n/config.ts`
2. `messages/{locale}.json`
3. RTL list if needed

## Checks

```bash
npm run check                      # types, lint, unit tests, content checks
npm run build && npm run test:e2e  # browser tests
```

Status and remaining work: `BLUEPRINT_STATUS.md`.
