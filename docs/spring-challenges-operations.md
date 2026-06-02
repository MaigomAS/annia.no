# Spring Challenges operations note

This note explains how the current Spring Challenges section works and how to evolve it later without redesigning the public page.

## Current behavior

- The public `/spring-challenges` page is data-driven: cards are generated from challenge records instead of being hardcoded one by one.
- The carousel shows up to three challenge cards at a time. If the portfolio has more than three challenges, the left/right controls rotate through the filtered list.
- Category filters and keyword search run against the localized challenge data, including title, summary, region, timeframe, status, outcomes and keywords.
- Images now resolve through a stable hub catalog in `src/data/challengeMedia.ts`. The public files live under `public/assets/hub/challenges/`, so the team can select a reusable image by key instead of scattering one-off paths across the challenge data.
- The explorer order is calculated by `featured`, `priority`, `updatedAt`, `publishDate` and finally `id`. This preserves manual control today while matching how a future database or graph editor would sort approved records.

## Short-term strategy: safe manual updates

Use the current TypeScript data as the lightweight “admin layer” until a graphical manager exists:

1. Add or replace images in `public/assets/hub/challenges/`.
2. Register each selectable image in `src/data/challengeMedia.ts` with a stable camelCase key.
3. In `src/i18n/translations.ts`, assign the challenge `imageKey` instead of a raw image path.
4. Use `featured: true` for the cards that must surface first in the initial explorer view.
5. Use numeric `priority` values in increments of 10 or 100. Lower numbers appear earlier and leave space to insert new records later.
6. Keep `publishDate` and `updatedAt` in `YYYY-MM-DD` format so the same metadata can be imported into a database later.

Example challenge record:

```ts
{
  id: 'unique-challenge-id',
  title: { es: 'Título del reto', en: 'Challenge title' },
  category: 'Sustainability',
  status: 'Scoping',
  region: { es: 'Región o territorio', en: 'Region or territory' },
  timeframe: { es: 'Periodo', en: 'Timeframe' },
  imageKey: 'blueEnergy',
  featured: true,
  priority: 20,
  publishDate: '2026-03-01',
  updatedAt: '2026-05-16',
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

1. Use a stable, unique `id` that can later become the database slug.
2. Choose an existing `category` from `src/data/challenges.ts` or add a new category there and add its label in `categoryLabels`.
3. Use one of the existing statuses unless the `ChallengeStatus` type and labels are extended.
4. Add the public image under `public/assets/hub/challenges/` and register it in `challengeImageCatalog`.
5. Add keywords in both Spanish and English so search remains useful in both locales.
6. Set `featured`, `priority`, `publishDate` and `updatedAt` instead of relying on array position.

## Future improvement: internal challenge manager or graph database

A good next step is a private secondary UI for the ANNiA team to manage challenges visually. The public page should keep loading from the same normalized challenge structure, while the private UI edits that structure through an API, CMS or graph database.

Suggested fields for that future manager:

- Basic content: title, summary, description, category, keywords, outcomes, region and timeframe.
- Lifecycle: draft, open, active, closed, expired or archived.
- Visibility: show on public site, feature in carousel, hide from search, priority order.
- Media: `imageKey`, cover image, gallery, partner logos, downloadable brief.
- Communication: contact owner, call-to-action copy, application link, update notes.
- Dates: publish date, application deadline, start date, end date and last updated date.
- Relationships for a graph database: challenge-to-territory, challenge-to-partner, challenge-to-capital-pathway, challenge-to-talent-profile and challenge-to-evidence nodes.

Suggested architecture:

1. Keep the public card component simple and read-only.
2. Store challenge records and image keys in a CMS or graph database.
3. Store image files in the same hub folder pattern or an equivalent object-storage bucket with stable keys.
4. Add a small admin route for creating/editing challenge blocks and selecting media from the registered hub catalog.
5. Generate the public portfolio from records where `visibility.public === true` and lifecycle is not archived.
6. Sort by the same `featured`, `priority`, `updatedAt` and `publishDate` contract used today.
7. Validate incoming records against the current TypeScript shape before rendering, so future automation cannot break the public explorer.

This approach gives the team immediate manual control over images and ordering while protecting the technical base for a future graphical workflow.
