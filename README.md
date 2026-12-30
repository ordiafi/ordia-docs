# Ordia docs

User and developer documentation for [Ordia Finance](https://ordia.finance): accounting, finance, lending and Web3 on one ledger. It will be served at `docs.ordia.finance`.

Built with [Folio](https://github.com/nizarsyahmi37/folio), a documentation framework on Next.js, MDX, Tailwind and shadcn/ui.

## Run it

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000/docs. Requires Node.js 20.9 or later.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Local site with live reload |
| `pnpm edit` | Page editor at `/edit` (local only) |
| `pnpm build` | Production build (runs the link and content checks first) |
| `pnpm test` | Unit tests |
| `pnpm lint` / `pnpm typecheck` | ESLint and TypeScript |
| `pnpm check:content` | Accessibility checks on what you write |
| `pnpm test:e2e` | Browser and accessibility tests (run `npx playwright install chromium` once) |

## Where things live

| Path | What |
| --- | --- |
| `content/docs/` | Docs pages in MDX; file paths become URLs (`content/docs/guide/setup.mdx` → `/docs/guide/setup`) |
| `content/blog/`, `content/changelog/` | Blog posts and release notes |
| `content/api/` | API descriptions (OpenAPI, GraphQL, AsyncAPI) for the API reference |
| `lib/site-config.ts` | Site name, tagline, theme, header links |
| `components/ordia-mark.tsx` | The Ordia logo mark (interim) |
| `lib/i18n.ts` | Languages |
| `lib/api/config.ts` | Which API descriptions become reference pages |

Copy `.env.example` to `.env.local` for local settings such as `NEXT_PUBLIC_SITE_URL`.

## Updating Folio

This site holds its own copy of Folio, made with `create-folio`. To update it, commit your work, then run:

```bash
npx create-folio@latest upgrade
```

Files we haven't changed are updated, our changes are merged with Folio's (conflicts are marked), and `content/` is left alone. Add `--dry-run` to preview. Folio's own guide is at [github.com/nizarsyahmi37/folio](https://github.com/nizarsyahmi37/folio).

## Licence

The Folio framework code is MIT-licensed; see [LICENSE](LICENSE). Ordia's documentation content and branding belong to Ordia Finance.
