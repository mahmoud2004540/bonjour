# Bonjour 2.0 — Blueprint status

Live: https://mahmoud2004540.github.io/bonjour/ar/

## Curriculum scenarios (published)

| Level | Scenarios |
|-------|-----------|
| A1 | Intro, **café (full task chain)**, shopping, transport, housing, health |
| A2 | Restaurant, hotel, phone, appointments |
| B1 | Work, service problem |
| B2 | Opinion + justification |
| C1 | Structured argument |
| C2 | **Register & nuance** |

## Shipped without keys

Vertical slice, i18n+RTL, materials on-site, placement v1.2, preference recommendations,
practice, real-life log, settings, privacy, domain checks, architecture notes.

### Blueprint alignment pass (Oct 2026)

- **Quality gates** — `npm run check` = typecheck + ESLint + Vitest + domain checks; CI runs it
  before every deploy, and the build no longer ignores type/lint errors.
- **Placement** — `domain/placement/scoring.ts` recomputes correctness from the versioned question
  bank (UI values are never trusted). Attempts are stored per learner + version and frozen at
  finalization; finalizing twice returns the same result. Written answers count as *writing*
  evidence awaiting review, and speaking is shown as not assessed.
- **No fabricated data** — removed invented study minutes and XP points. Dashboard, path and
  achievements show only real evidence (goals demonstrated, lessons completed, study days).
- **i18n** — UI strings moved out of `locale === "ar" ? … : …` ternaries into `messages/*`;
  placeholder copy ("—") replaced. A test enforces identical keys across en/fr/ar.
- **Accessibility** — visible focus ring everywhere, single `<main>` landmark, localized skip
  link, real `lang`/`dir` on `<html>`, WCAG AA contrast for secondary text.
- **Design system** — colors are CSS-variable tokens; light + dark themes (follows the device,
  or choose in Settings).

- **Materials in French** — every on-site material has a French note and every term a French
  gloss (`domain/resources/materials-fr.ts`, enforced by a test).
- **Motion** — hover lifts of 1–2px at ~150–200ms, no idle 3D tilt, no infinite decorative
  animation; loading skeletons and progress transitions kept; reduced-motion respected.
- **Browser tests** — Playwright (`npm run test:e2e`, mobile + desktop) runs in CI before deploy:
  EN/FR/AR direction and language, no raw keys, no horizontal scroll, single landmark, skip
  link, onboarding → placement → honest profile → dashboard, no placement retake, theme choice.

## A1 syllabus (Oct 2026)

A complete A1 curriculum replaces the earlier A1 lessons (`src/domain/course/a1/`), 13 units:

| # | Unit | Grammar focus |
|---|------|---------------|
| 1 | Bonjour ! | s'appeler, tu / vous, alphabet |
| 2 | Qui êtes-vous ? | être, avoir, nationalities, numbers 0–69 |
| 3 | Ma famille | possessives, articles, ne… pas / pas de |
| 4 | Une journée ordinaire | present -er, reflexive verbs, telling the time |
| 5 | En ville | il y a, au / du, imperative for directions |
| 6 | Au café et au restaurant | je voudrais, questions, partitives, 70–100 |
| 7 | Faire les courses | quantities + de, ce / cette / ces, vouloir, acheter |
| 8 | Se déplacer | aller, venir, prendre, prepositions with places, question words |
| 9 | Chez moi | prepositions of place, adjective position, ordinals, 100+ |
| 10 | La santé | avoir mal à, il faut / devoir, depuis / pendant |
| 11 | Loisirs et météo | aimer + article, faire de / jouer à / jouer de, weather |
| 12 | Week-end et projets | futur proche, passé composé with avoir and être |
| 13 | Bilan A1 | DELF A1 format review (four skills) |

Each unit: can-do goals → context → dialogue (browser TTS, labelled) → comprehension →
vocabulary → grammar (tables, examples, common errors) → pronunciation → culture → practice
(typed, multiple choice, word order; accent-aware checking) → guided writing with a model and
self-check → real-life task (self-assessed) → unit test (70% to pass; answers revealed only after a
pass). Explanations in English, French and Arabic.

- Old A1 to C2 lesson links redirect to the replacing unit; completed old lessons carry over.
- Content tests (`tests/course.test.ts`) check translations, item validity and a list of common
  French errors in all model French.

## A2 syllabus (Oct 2026)

A complete A2 curriculum in the same format replaces the earlier A2 lessons
(`src/domain/course/a2/`), 13 units:

| # | Unit | Grammar focus |
|---|------|---------------|
| 1 | Retrouvailles | passé composé (avoir / être, agreement), déjà / jamais, il y a / depuis |
| 2 | Souvenirs d'enfance | imparfait, avant / maintenant |
| 3 | Le monde du travail | direct object pronouns, formal questions, savoir / connaître |
| 4 | Shopping et mode | comparatives and superlatives, lui / leur |
| 5 | En cuisine | pronoun en, imperative with pronouns |
| 6 | En voyage | futur simple, pronoun y |
| 7 | Au téléphone | polite conditional, proposing / accepting / refusing |
| 8 | Un dîner au restaurant | relative pronouns qui / que / où, polite complaints, trop / assez |
| 9 | Ville ou campagne ? | giving an opinion, ne… que, connectors |
| 10 | Films, livres et écrans | adverbs in -ment, telling a story, double pronouns |
| 11 | Démarches et imprévus | venir de, être en train de, formal email |
| 12 | Projets et rêves | conditional for wishes, si + présent, pour + infinitive |
| 13 | Bilan A2 | DELF A2 format review (four skills) |

- Multiple-choice options are shown in a stable shuffled order per question, so the right
  answer is not always in the same place.

## B1 syllabus (Dec 2026)

A complete B1 curriculum in the same format replaces the earlier B1 lessons
(`src/domain/course/b1/`), 13 units:

| # | Unit | Grammar focus |
|---|------|---------------|
| 1 | Parcours de vie | pluperfect and the other past tenses |
| 2 | Travail | subjunctive, double pronouns |
| 3 | Consommation | cause and consequence, dont |
| 4 | Conseils | past conditional |
| 5 | Imprévus | reported speech, possessive pronouns |
| 6 | Médias | passive, nominalisation |
| 7 | Donner et défendre son opinion | indicative or subjunctive, argument connectors |
| 8 | Courriers et démarches | gerund, formal formulas, time limits |
| 9 | Environnement | si + imparfait, goal, indefinites |
| 10 | École et apprentissage | contrast and concession, verb + à / de |
| 11 | Films, livres et critiques | emphasis, lequel / auquel |
| 12 | Projets et engagement | future perfect, unreal past, conditions |
| 13 | Bilan B1 | DELF B1 format review (four skills) |

## B2 syllabus (Dec 2026)

A complete B2 curriculum in the same format replaces the earlier B2 lessons
(`src/domain/course/b2/`), 13 units:

| # | Unit | Grammar focus |
|---|------|---------------|
| 1 | D'une génération à l'autre | past subjunctive, plus… plus… |
| 2 | S'informer aujourd'hui | conditional for unconfirmed news, citing sources |
| 3 | Le travail en mutation | participles, gerund, verbal adjective |
| 4 | La ville de demain | nuanced cause, consequence and intensity |
| 5 | Climat et responsabilités | conditions beyond « si », que… ou non, tant que |
| 6 | École et égalité des chances | quel que / quoi que, commenting on figures |
| 7 | Argumenter et réfuter | degrees of certainty, concession then refutation |
| 8 | Écrits formels et réclamations | formal register, complaint plan |
| 9 | Santé, science et société | time clauses, agreement of reflexive verbs |
| 10 | Histoire et mémoire | recognising the passé simple, past time markers |
| 11 | Économie et consommation | faire / laisser + infinitive, passive reflexive |
| 12 | Langues et cultures | subjunctive in relative clauses, registers |
| 13 | Bilan B2 | DELF B2 format review (four skills) |

## C1 syllabus (Dec 2026)

A complete C1 curriculum in the same format replaces the earlier C1 lessons
(`src/domain/course/c1/`), 13 units:

| # | Unit | Grammar focus |
|---|------|---------------|
| 1 | Le pouvoir des mots | modulating a claim, precise verbs |
| 2 | L'argumentation rigoureuse | si… n'en… pas moins, quand bien même, pour… que |
| 3 | Et si… ? Hypothèses et fictions | hypothesis without « si », recognising eût / fût |
| 4 | Le travail a-t-il un sens ? | detachment, ce dont / ce à quoi…, inversion |
| 5 | Décrypter les politiques publiques | nominalisation, impersonal phrases |
| 6 | L'art de la synthèse | neutral reporting verbs, reformulation |
| 7 | Culture et identités | definitions, refined negation |
| 8 | Sciences et techniques en question | strength of causal links, comme si |
| 9 | Justice et responsabilité | obligation and prohibition, autant… autant |
| 10 | Lire la littérature | free indirect speech, imperfect subjunctive (recognition) |
| 11 | L'humour et l'implicite | presupposition, irony, registers |
| 12 | L'exposé et le débat | signposting, self-correction |
| 13 | Bilan C1 | DALF C1 format review (four skills) |

## C2 syllabus (Dec 2026)

A complete C2 curriculum in the same format replaces the earlier C2 lessons
(`src/domain/course/c2/`), 13 units:

| # | Unit | Grammar focus |
|---|------|---------------|
| 1 | La nuance juste | place of the adjective, fine degrees |
| 2 | L'éloquence et ses pièges | oratorical period, expressive inversion |
| 3 | Débattre sans rompre | refuting from within, mood and meaning |
| 4 | Questions d'éthique | si tant est que, que je sache, fût-ce / dût-il |
| 5 | Une histoire, cent styles | sentence length, punctuation |
| 6 | Les temps du récit | expressive tenses, passé antérieur, surcomposé |
| 7 | L'essai, une pensée en marche | maxims, que ne…, inversion |
| 8 | Traduire : fidélité et trahison | false friends, calques, compensation |
| 9 | Le français au pluriel | regional grammar, norm and usage |
| 10 | La mémoire des mots | doublets, delicate agreements and plurals |
| 11 | Le métier de critique | degrees of judgement, voire / sinon |
| 12 | Du dossier à l'article | oral report, cohesion of long texts |
| 13 | Bilan C2 | DALF C2 format review (two papers) |

## Accounts (Oct 2026)

- The first screen is sign-in. With Supabase configured, every page except sign-in, sign-up,
  password reset, About and Privacy requires an account; progress syncs to the account
  (`learner_state`, row-level security) and follows the learner across devices.
- Sign-up with email confirmation, sign-in, forgot / reset password, sign-out (clears the
  device). Errors are translated, never raw.
- Without keys the site stays in local mode and the sign-in page says so.
- Setup: `supabase/README.md`.

## Design and navigation pass (Dec 2026)

- **Visual idea** — the curriculum is a métro network: a level is a line, a lesson a
  station, the exam the end of the line (`components/course/lines.ts`, `LineMap`, `.station-plate`).
  Illustrations are in-house SVG (`components/illustrations/`). RATP's logo and typeface are not used.
- **Type and color** — headings in EB Garamond (Latin) and Amiri (Arabic), text in IBM Plex Sans
  Arabic. Navy and white only; red marks one thing per screen: where to start. No shadows (`--brand*` / `--accent*`, light and dark).
- **One section list** — `components/layout/sections.ts` feeds the dashboard and the menu; a
  browser test checks every section is reachable. Grammar, chapters, writing, quick help,
  real life, review, progress, achievements and profile had no way in before.
- **Phones** — tab bar for the main sections, hidden during lessons and exams.
- **No lost progress** — learners with a profile are never sent back through onboarding.
- **Honest numbers** — the streak drops to 0 after a missed day; "due" counts only words
  already seen, not new ones.
- **Site basics** — icon, home-screen manifest, titles and descriptions per language, translated
  404, and a start page that follows the browser language.

## Remaining

- Review of the French content by a qualified teacher (A1 to C2)
- Native-speaker recordings for dialogues (currently browser speech synthesis)
- Visual regression snapshots (screenshot diffs) once the design stabilises

## Blocked on keys/assets

server-authoritative placement scoring (needs a server function) · real audio · speech scoring · Stripe · AI ·
admin CMS / human review queue
