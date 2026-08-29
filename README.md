# Payload CMS – Blog Overview Block

A Payload CMS project that implements a reusable blog overview section as a block. The project includes article and category collections, a block configuration, a frontend renderer, and a seed script with demo content.

The task required Payload CMS running with a SQLite database and the attached design built as a reusable block. The solution follows that requirement directly.

## Tech Stack

- Payload 3
- Next.js
- SQLite (via better-sqlite3)
- TypeScript
- React

## Getting Started

### Prerequisites

- Node.js 20 or later
- pnpm

### Installation

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create a `.env` file:

   ```bash
   cp .env.example .env
   ```

   Set a value for `PAYLOAD_SECRET`.

3. Seed the database:

   ```bash
   pnpm seed
   ```

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Open the frontend at [http://localhost:3000](http://localhost:3000) and the admin panel at [http://localhost:3000/admin](http://localhost:3000/admin).

## Project Structure

```
src/
  app/
    (frontend)/       # public site
    (payload)/        # admin and API routes
  blocks/
    BlogOverview/     # block config, server component, client component
  collections/        # Articles, Categories, Pages, Users, Media
  seed/               # demo data seed script
  payload.config.ts
  payload-types.ts
```

## What I Built

- A `Blog Overview` block that renders a searchable, sortable, paginated list of articles.
- Article and category collections with fields matching the design content.
- A page collection that supports block-based layouts.
- A seed script that creates 10 categories, 330 articles, and a homepage configured with the block.

## What I Prioritized

- Making the block editable entirely from the Payload admin.
- Keeping the content model simple for non-technical users.
- Matching the provided design closely, including typography, spacing, and interactive behavior.
- Separating server data fetching from client-side interactivity for maintainability.

## Important Choices Made

- Used a seed script to populate demo content quickly and reproducibly.
- Kept the block configuration fields limited to what the design required.
- Stored article metadata (date, views, read time) in dedicated fields to preserve sorting and filtering capabilities.
- Used client-side filtering and pagination for simplicity, given the small dataset size.

## What I Would Improve With More Time

- Add server-side filtering and pagination for larger datasets.
- Create individual article pages and link cards to them instead of anchor-only links.
- Add localization support (Danish and English).
- Expand test coverage for search, sorting, and pagination.
- Consider image support for article cards if needed later.
