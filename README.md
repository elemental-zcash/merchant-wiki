# Zcash Merchant Wiki

A community handbook for merchants accepting Zcash, built with Next.js, Fumadocs, MDX, and Tailwind CSS in a pnpm workspace.

## Quick start

Use Node.js 22.13+ and pnpm 12 (the repository pins pnpm 12.8.1).

```sh
pnpm install
pnpm dev
```

Open <http://localhost:3000>. The handbook is at `/docs`.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the wiki development server |
| `pnpm typecheck` | Generate Next.js route types and check TypeScript |
| `pnpm build` | Build all workspace applications |
| `pnpm start` | Serve the wiki production build |
| `pnpm --filter @merchant-wiki/wiki <command>` | Run a command in the wiki app |

## Workspace

```text
apps/
  wiki/                       Next.js + Fumadocs application
    app/                      Homepage, handbook, and search routes
    content/docs/             MDX handbook and sidebar metadata
    lib/                      Content loader and shared site configuration
    components/               MDX component mappings
packages/                     Reserved for future shared packages
```

The workspace is contained in this repository; sibling Zcash repositories are independent.

## Initial content

- Getting started and a first-payment checklist
- Wallets and address basics
- Requests, confirmations, refunds, and payment exceptions
- BTCPay Server and custom integration outlines
- Merchant operations, resources, and contribution guidance

This is an initial documentation skeleton. Sections marked **To expand** need tested walkthroughs. It does not connect to a wallet, create invoices, or process payments.

The app uses webpack for development and production builds to support environments that restrict Turbopack loader-worker ports.

## Editing the handbook

Add `.mdx` pages under `apps/wiki/content/docs` with `title` and `description` frontmatter. Update the relevant `meta.json` to include them in the sidebar. Fumadocs indexes the content for search automatically.

The content collection uses Fumadocs MDX's Macro API in `apps/wiki/lib/source.ts`. Site identity and repository links live in `apps/wiki/lib/shared.ts`. The homepage lives in `apps/wiki/app/(home)/page.tsx`.

Before submitting changes, run `pnpm typecheck` and `pnpm build`, then preview the changed pages. Include upstream sources and tested software versions for technical instructions.

## Deployment

Run `pnpm build` at the workspace root, then `pnpm start` to serve the app. For a Next.js hosting provider, use `apps/wiki` as the application root and install dependencies using the workspace lockfile. No environment variables are required locally. Set `NEXT_PUBLIC_SITE_URL` to your public origin when deploying so social image URLs resolve correctly; see `apps/wiki/.env.example`.

## License

[MIT](LICENSE).
