# Portfolio site

A portfolio site that presents a frontend developer to recruiters and employers.

Product intent (goal, audience, site structure, content, MVP criteria) is in `docs/brief.md`. Read it when planning user-facing features: pages, content or site structure.

## Stack and hosting

- Next.js (App Router), built with the OpenNext adapter (`@opennextjs/cloudflare`) and served by Cloudflare Workers at the root path.
- Pages are prerendered unless they read request data; request-time rendering runs in the Worker.
- Wrangler config: `wrangler.jsonc`. Deploy only through a named environment: `test` is the Worker `resume2-test` on `workers.dev`, `production` is `resume2-production` on `leonidbelikov.com` only.
- `npm run preview` runs the build in the local Workers runtime; `npm run deploy` deploys `test` (CI does this on pushes to `main`).
- Production is released only by CI, when the human pushes a `v*` tag (`npm run deploy:production`). Never push tags. Rollback: `docs/rollback.md`.
- `SITE_ENV` (`test` | `production`) is set twice per environment, with the same value: in `wrangler.jsonc` for the runtime and in the npm script for the build. Read it only through `isProductionSite()` in `app/_lib/siteEnv.ts`; unset means non-production.
- Workers Free plan: the compressed Worker must stay under 3 MiB.
- OpenNext caching (ISR, incremental cache) and image optimization are not set up, so do not use `next/image` with the default loader or ISR.
- Styling: Tailwind CSS v4. Design tokens live in the `@theme` block of `app/globals.css`; components use token utilities, never hex values. Type sizes are mobile-first: base values are mobile, larger ones apply from `md`. Fonts load via `next/font/google` in `app/layout.tsx`.
- Content is stored in the repository. No database, blog or CMS.
- Verify Next.js details against the current documentation when planning. Docs matching the installed version ship in `node_modules/next/dist/docs/`.

## Code comments

- Comment only non-obvious decisions specific to this project. Do not explain how frameworks or libraries work, and do not comment the obvious.
- Keep comments short. Put detailed rationale in the plan and the PR description.
- Answer a reviewer's question about code in the PR reply; change code comments only when the answer is a project-specific decision.

## Folder structure

- `app/`: Next.js App Router routes and their component tests (`*.test.tsx`, next to the component); `globals.css` holds Tailwind, the design tokens and the `page-container` utility. The root `layout.tsx` renders the footer and sets the shared metadata; the header comes from the route. `sitemap.ts` and `robots.ts` generate `/sitemap.xml` and `/robots.txt`. `icon.svg` is the master of the site icon; `favicon.ico` (16 and 32 px) and `apple-icon.png` (180 px, opaque) are rendered from it, so update all three together.
- `app/(main)/`: route group for pages with the standard header (`layout.tsx`): the home page and `services/`.
- `app/about/`: renders the header itself to add the Before / Now view switch to it; the view mode comes from `?view`, so the page renders per request.
- `app/_components/`: shared components (site header, mobile menu, footer, home and about page sections) and their tests. One component per file, named after the component, including small helpers used by a single parent. `createPortraitRenderer.ts` holds the WebGL2 code and shaders of the hero portrait transition.
- `app/_content/`: typed site content shared between components and pages (role title, engagement formats, contacts, about page content with its `view` marks, portrait images per view, resume path, SEO data in `seo.ts`: production URL, keywords, page titles and descriptions, sharing image). Keep site content (lists, links, contacts, copy reused across pages) here as typed exports, not inline in components; tests import the same data instead of repeating literals.
- `app/_lib/`: server-side helpers and their tests (`siteEnv.ts`: the environment flag; `siteMetadata.ts`: metadata shared by all pages, with `noindex` outside production).
- `public/`: static files served as Workers assets, including the PDF CV that the site offers as a download (`Leonid-Belikov-Resume.pdf`) and, in `static/`, the hero portrait images and the Open Graph image (`og-image.png`; its text repeats the job title and the offer from the home hero); `_headers` sets caching headers for them.
- Root config: `next.config.ts`, `open-next.config.ts` (OpenNext adapter), `wrangler.jsonc` (Worker and environments), `vitest.config.mts` and `vitest.setup.ts` (tests), `postcss.config.mjs` (Tailwind), `tsconfig.json`, `eslint.config.mjs`, `.nvmrc` (Node version for CI and local development).
- `docs/`: `brief.md` (project intent), `rollback.md` (production rollback procedure).
- `tests/`: unit tests for scripts (`*.test.ts`).
- `.claude/`: shared Claude Code settings (`settings.json`), including the rules that keep `.env` files unreadable.
- `.github/workflows/`: GitHub Actions CI (`ci.yml`): lint, typecheck, test and build on pull requests to `main`, pushes to `main` and pushed `v*` tags; job `deploy` deploys the `test` Worker on pushes to `main` and manual runs; job `deploy-production` deploys the `production` Worker on pushed `v*` tags. Each deploy job uses Cloudflare secrets of the GitHub environment with the same name as the Wrangler environment.

Update this section when folders are added.

## Tests

- Vitest runs all tests; the file extension picks the environment: `*.test.tsx` runs in jsdom (component tests with React Testing Library), `*.test.ts` runs in Node.
- Component tests live next to the component; script tests live in `tests/`.
- `npm test` runs all tests once; `npm run test:watch` runs them in watch mode.
- Async Server Components cannot be rendered by Vitest; cover them with E2E tests.
- Do not mock the project's own components in tests. Replace only what jsdom lacks (WebGL, image decoding) and framework APIs, at the lowest boundary.

## Language

Everything in the repository is English, with no Russian: code and comments, branch names, commits, issues, PRs, README, `CLAUDE.md` and documentation. Russian is allowed only in chat (including plans) and in private notes outside the repository.

## Process

- Plan first and wait for explicit approval, unless the request fully determines the diff (no choices about what to add, remove or rewrite).
- When a plan adds or changes content types in `app/_content/`, show the TypeScript types in the plan and tie each field to an acceptance criterion or the design.
- UI: for each interactive element, state in the plan what the user sees after using it in the final layout. If nothing visible happens, raise it before approval, even when an acceptance criterion asks for the element.
- Work on a new branch named `<type>/agt-<N>-<topic>`, where `AGT-<N>` is the Linear issue (e.g. `chore/agt-5-linear-mcp`). Never commit to `main`.
- Create and edit files with the Edit and Write tools, not with shell redirection, heredocs, `sed -i` or scripts. Exceptions: commands that create or change files as a side effect (package installs and lockfiles, codegen, builds, linters and formatters with `--fix` or `--write`), and moving or deleting files with `git mv` and `git rm`.
- Keep commits small. Stage explicit paths (`git add <files>`), never `git add -A`.
- Before saying the branch is ready, run every available check (tests, lint, typecheck, build) and fix failures.
- Never push and never merge. When the branch is ready, say so and wait; after the human pushes, open the PR with `gh pr create`.
- Right after opening a PR, start a background watch on it (comments, inline comments, reviews, pushes, CI, state) and read what is already there. Keep it running until the PR is merged or closed. Report new activity; do not change code in response to a review comment unless the comment explicitly asks for it. After review fixes, update the PR description if it no longer matches the diff: it becomes the squash commit message.
- After the PR is merged, do not switch branches, pull or delete branches. Cleanup is done by the human; if asked, reply with the commands to run instead.
- PR description: what and why, assumptions, how it was verified (for each acceptance criterion of the issue: the evidence, or "not verifiable before merge"; when the diff itself is the evidence, as for docs or config changes, write "see the diff"), issues noticed out of scope, `Fixes <ISSUE-ID>`.
- Start every PR comment or reply you post with `🤖 **Claude Code:**`.
- If CI exists, read `gh pr checks` and fix failures on the same branch.

## Linear

- At session start the human gives a Linear issue ID (`AGT-N`). Read the issue with the Linear MCP before planning.
- Before planning, check that the issue is in `Plan`. In any other status, stop and ask the human; do not plan from a sketch or a draft.
- Move the issue: `Implementation` right after plan approval (sessions start in plan mode, where Linear writes are blocked), `Push` when the branch is ready, back to `Implementation` on review fixes. Never set `Plan`, `Review`, `Retro` or `Done`.
- When updating the issue, change only its status. Never edit the title, description or other fields; propose changes in the session instead.
- Comment on the issue with the approved plan summary. Do not post the PR link: Linear attaches the PR automatically.
- Start every issue comment you post with `🤖 **Claude Code:**`.
- Work only on the given issue. Do not create, delete or change other issues or projects.
- Everything in Linear is in English.
- Test hooks by piping sample JSON into the hook script; never make real MCP calls that change data to test them.

## Working principles

**Ambiguous tasks**
- State your assumptions. Ask questions at plan time.
- Stop only before irreversible or risky actions.

**Scope**
- Change only what the task needs. No unrelated refactors.
- List issues you notice at the end instead of fixing them.
- Remove only what became unused because of your changes.

**Minimal solution**
- No unrequested features, settings or speculative abstractions.
- Validate data at boundaries only.

**Done criteria**
- Define them before coding.
- Bug: write a failing test first.
- Logic: add tests together with the code.
- UI: verify by build and screenshot.
- UI: compare each section with the design board's values (spacing, sizes, alignment) and list every mismatch; a downscaled full-page screenshot alone does not prove a match. If the board's values are not available in the session, ask the human for them before comparing, and do not report a match without them.
- UI: before saying the branch is ready, list the lower bound of every breakpoint the change uses and the shared elements it touches (header, footer). For each, check that rows fit without wrapping and that shared elements keep the same position on every page, and say how it was checked: a screenshot or a calculation. A calculation is a hypothesis, not proof. After review fixes that change layout or styles, repeat the check for the changed elements, and do not call the PR ready to merge until the human confirms the result or provides new screenshots. List problems of the design board itself separately.
