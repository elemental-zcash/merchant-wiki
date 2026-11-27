# Contributing (/docs/contributing)

## Write a useful guide [#write-a-useful-guide]

1. Choose a merchant task and describe the expected result.
2. Record the date, software versions, and network used for testing.
3. Provide reproducible steps and expected outputs.
4. Cover the most common failure and its recovery path.
5. Link the upstream documentation supporting technical claims.

## Content conventions [#content-conventions]

Pages live in `apps/wiki/content/docs` as MDX files. Each page needs `title` and `description` frontmatter. Folder-level `meta.json` files control sidebar ordering.

Use relative links or `/docs/...` links for other wiki pages. Label untested steps and unfinished sections clearly. Do not include real customer information, private keys, or recovery phrases in examples.

## Verify a contribution [#verify-a-contribution]

Run `pnpm typecheck` and `pnpm build` from the repository root. Preview with `pnpm dev`, then check the sidebar, internal links, search, and both color themes.
