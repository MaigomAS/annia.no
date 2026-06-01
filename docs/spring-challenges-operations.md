# Spring Challenges operations note

This note explains how the current Spring Challenges section works and how to evolve it later without redesigning the public page.

## Current behavior

- The public `/spring-challenges` page is data-driven: cards are generated from the challenge objects instead of being hardcoded one by one.
- The carousel shows up to three challenge cards at a time. If the portfolio has more than three challenges, the left/right controls rotate through the filtered list.
- Category filters and keyword search run against the localized challenge data, including title, summary, region, timeframe, status, outcomes and keywords.
- For now, “most current” is controlled by the order of the challenge objects in the data array: place the highest-priority or newest challenges first.

## Adding or updating challenges today

Edit `src/i18n/translations.ts`, inside `localizedChallenges`, and add one object per challenge using the same structure as the existing entries:

```ts
{
  id: 'unique-challenge-id',
  title: { es: 'Título del reto', en: 'Challenge title' },
  category: 'Sustainability',
  status: 'Scoping',
  region: { es: 'Región o territorio', en: 'Region or territory' },
  timeframe: { es: 'Periodo', en: 'Timeframe' },
  image: '/assets/challenges/example.svg',
  summary: {
    es: 'Resumen corto del reto.',
    en: 'Short challenge summary.',
  },
  outcomes: [
    { es: 'Resultado esperado 1', en: 'Expected outcome 1' },
    { es: 'Resultado esperado 2', en: 'Expected outcome 2' },
  ],
  keywords: [
    { es: 'palabra clave', en: 'keyword' },
    { es: 'territorio', en: 'territory' },
  ],
}
```

Checklist for new challenges:

1. Use a stable, unique `id`.
2. Choose an existing `category` from `src/data/challenges.ts` or add a new category there and add its label in `categoryLabels`.
3. Use one of the existing statuses unless the type and labels are extended.
4. Add a public image under `public/assets/challenges/` or reuse an existing asset path.
5. Add keywords in both Spanish and English so search remains useful in both locales.
6. Place the challenge higher in the array if it should appear earlier in the carousel.

## Future improvement: internal challenge manager UI

A good next step is a private secondary UI for the ANNiA team to manage challenges visually. The public page should keep loading from the same normalized challenge structure, while the private UI edits that structure through an API or CMS.

Suggested fields for that future manager:

- Basic content: title, summary, description, category, keywords, outcomes, region and timeframe.
- Lifecycle: draft, open, active, closed, expired or archived.
- Visibility: show on public site, feature in carousel, hide from search, priority order.
- Media: cover image, gallery, partner logos, downloadable brief.
- Communication: contact owner, call-to-action copy, application link, update notes.
- Dates: publish date, application deadline, start date, end date and last updated date.

Suggested architecture:

1. Keep the public card component simple and read-only.
2. Store challenge records in a CMS or database.
3. Add a small admin route for creating/editing challenge blocks.
4. Generate the public portfolio from records where `visibility.public === true` and lifecycle is not archived.
5. Sort by `featured`, `priority`, `publishDate` or `updatedAt` instead of relying only on array order.

This would let the team add or close challenges from a graphical interface while the main site automatically reflects the latest approved records.
