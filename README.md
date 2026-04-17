# cody-shared

Shared code across the Cody product suite:

- Cody CRM
- Cody Intel
- Cody Grow
- Cody Retail (in development)

## What lives here

- Design tokens (CSS variables + JS constants)
- Shared TypeScript types (org, auth, Cody conversations, products)
- Shared Supabase client factory
- (Future) Cross-product UI components like the product switcher
- (Future) Shared hooks like useCodyAI

## What does NOT live here

- Product-specific pages, components, or logic
- Drifted components that each product has its own version of (AppLayout, auth providers, etc.)

## Installation in consumer repos

```bash
npm install github:TGS-Chaz/cody-shared#main
```

## Usage

```typescript
import { tokens } from 'cody-shared';
import type { CodyConversation, CodyMessage } from 'cody-shared';
import { createCodySupabaseClient } from 'cody-shared/supabase';
```

## Development

```bash
npm install
npm run build   # outputs to dist/
npm run dev     # watch mode
```

## Publishing changes

Changes are published by pushing to `main`. Consumer repos that reference `#main` will pick up the latest on `npm install`.

To pin consumer repos to a specific commit, use `#<commit-hash>` instead of `#main`.
