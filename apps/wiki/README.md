# Wiki app

The `@merchant-wiki/wiki` workspace contains the Zcash Merchant Wiki.

See the [repository README](../../README.md) for setup and commands. Run `pnpm dev`, `pnpm typecheck`, and `pnpm build` from the repository root.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Merchant handbook homepage |
| `/docs` | MDX documentation with navigation and table of contents |
| `/api/search` | Fumadocs content search |
| `/llms.txt` | Documentation index for text clients |
| `/llms-full.txt` | Full documentation text |
| `/llms.mdx/docs/.../content.md` | Individual page Markdown |
| `/og/docs/.../image.png` | Generated documentation social images |

Content is defined in `lib/source.ts` with the Fumadocs MDX Macro API. Add pages in `content/docs` and order them with `meta.json`.
