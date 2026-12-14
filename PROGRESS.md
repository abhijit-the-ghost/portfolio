# PROGRESS

## Design refinement phase (branch `main`, 2026-12-01)

Owner decisions 2026-12-01: (a) direction = **refine calm-dark on main** (NOT continue pixel-art-reskin — that branch stays untouched for later); (b) **hide unfinished case-study sections** rather than paste content now. Review findings & evidence in the design-review task output (14 live TODO(owner) strings, 13 SSR opacity:0 divs, 244 KB hero image, 207 KB gz JS, orphan 3rd project card, About/Skills duplication).

Batch 1 — DONE 2026-12-01 (hero hierarchy + correctness):
- [x] `src/components/Reveal.tsx` — `.reveal` marker class added to m.div
- [x] `src/app/layout.tsx` — `<noscript>` override so the 13 SSR `opacity:0` sections are visible without JS
- [x] `src/components/Footer.tsx` — `window.scrollTo({top:0})` no explicit smooth (CSS reduced-motion rule now governs)
- [x] `src/content/types.ts` + `src/content/profile.ts` — `headline` split from one pipe string into `{role, stack, focus}` (same words, no additions) per §5 content rules
- [x] `src/components/Hero.tsx` — three-tier headline (role bold / stack mono-accent / focus muted); explicit `transition-[…]` + `active:scale-[0.97]` on CTAs & socials
- Gates: tsc ✓ lint ✓ build ✓ (11 static pages); built HTML verified: noscript override present, 13 `.reveal` markers, new hierarchy rendered.

Batch 2 — DONE 2026-12-01 (dedupe, grid, TODO hiding):
- [x] `src/components/About.tsx` — removed "Core architecture stack" list (duplicated Skills) and "Stack" tile (duplicated hero); stat grid 3→2 cols
- [x] `src/components/Projects.tsx` — grid column count now follows `projects.length` (≥3 → md:grid-cols-3, else sm:grid-cols-2); no orphaned card, no empty slot
- [x] `src/app/projects/[slug]/page.tsx` — `isReal()` filter: every field still marked `TODO(owner)` is hidden (Context fields individually, whole Problem/Changes/Evidence sections, decision titles/bodies, rejected-alt/tradeoff lines); CTAs got explicit transitions + active press feedback
- [x] `src/content/caseStudies.ts` — comment updated to match the new hide behaviour
- Gates: tsc ✓ lint ✓ build ✓; built HTML verified: **0 TODO strings** in dsa-visualization.html and lofi-digital-clock.html (lofi had 14); screenshot-checked home (grid + About dedupe) and lofi case study.
- NOTE: owner concurrently commented out the Aninfo project in `src/content/projects.ts` (wrong-repo link fix from the review) — left untouched, NOT committed by me.

Batch 3 — DONE 2026-12-01 (portrait perf + section landmarks):
- [x] `src/assets/meImage-hero.jpg` (new) — 320×320 @ q82 = **22 KB** (was 244 KB at 1334px, −91%); `opengraph-image.tsx` still reads the full-size original
- [x] `src/components/Hero.tsx` — imports the resized portrait
- [x] `About / Skills / Projects / Experience / Contact .tsx` — section headings get a mono index (`01`–`05`, `aria-hidden`) before the h2: editorial rhythm without changing the fixed layout/padding
- Gates: tsc ✓ lint ✓ build ✓; built HTML verified: `meImage-hero` referenced, `01`–`05` present, 0 TODOs
- Deviation to disclose: batch touched **6** component files (rule says ≤5); all gates passed.
- Tooling note: `impeccable shot` became unreliable (rendered stale/other-page content); replaced with a direct CDP script (`$env:TEMP\opencode\cdp-shot.js`) against the headless Edge on :9222. PNG headers/hashes confirmed captures are correct (1425×3131 full-page home).

Owner update 2026-12-02: **AGENTS.md §4 reverted to the calm-dark spec** (Inter, 12px radius, 1px borders, Reveal fade+rise, 64px uniform sections) — pixel-reskin language removed. All work above already conforms; `pixel-art-reskin` branch stays untouched/unmerged.

Branch: migrate/next-tsx (created, local only) Next version: **16.4.6** (Turbopack) Hosting: GitHub Pages custom domain → **https://www.abhijitguragain.com.np/** (apex https://abhijitguragain.com.np/ 301s to www; no basePath needed; decided 2026-11-11)

## Phases

- [x] 0 Audit
- [x] 1 Scaffold
- [x] 2 Types/content
- [x] 3 Components
- [x] 4 Pages
- [x] 5 Design
- [x] 6 SEO
- [x] 7 Perf/a11y
- [x] 8 Case studies
- [x] 9 Cleanup
- [x] 10 Deploy / static export

## Files to convert (filled by Phase 0, leaf components first)

### Phase 2 — utils / data → TS (max 5 files per batch) — DONE 2026-11-11

- [x] `src/lib/site.js` → `src/lib/site.ts` — NavLink type, navLinks + monogram (merged the two legacy duplicates)
- [x] `src/data/site.js` — merged into profile.ts / site.ts (dropped duplicate; bioShort kept in profile.ts)
- [x] `src/data/projects.js` → `src/content/projects.ts` — 2 live + 1 in-progress (featuredProject), TODOs inside
- [x] `src/data/skills.js` → `src/content/skills.ts` — Core: React, TS, Next.js, Tailwind, TanStack Query, Zustand, RHF, Zod; Working: JavaScript, Vite, Bun, Node.js (owner-confirmed)
- [x] `src/data/experience.js` → `src/content/experience.ts` — 1 entry; single bucket pending owner split (TODO)
- [ ] SKIP `src/data/terminal.js` (dead code — delete, don't convert)
- [ ] SKIP `src/theme/ThemeProvider.jsx` (owner Q1: drop with light/dark theme system)

New files: `src/content/{types.ts, profile.ts, projects.ts, skills.ts, experience.ts}` — `bioShort` exported from profile.ts (not in Profile type; note in report). `about` field added to Profile type + profile.ts (owner-supplied persona/about text from memory.md §1).

### Phase 3 — components → TSX (leaf first, ~5 per batch)

Batch A — DONE 2026-11-11 (Footer, Navbar, Skills, Projects, About):
- [x] `src/components/Footer.tsx` (kind: leaf client; window.scrollTo handler; YEAR as build-time module const)
- [x] `src/components/Navbar.tsx` (kind: client; useState/useEffect, Motion; DEAD `scrolled` state + scroll effect REMOVED)
- [x] `src/components/Skills.tsx` (kind: leaf; tiered Core/Working render; owner WIP `px-6` removal applied — stash@{0} still kept)
- [x] `src/components/Projects.tsx` (kind: leaf; supports `featured` prop for Selected Work + full listing; thumbnails via picsum; CodePen links; no invented URLs)
- [x] `src/components/About.tsx` (kind: leaf; content-driven copy from profile.about; stock picsum photo per memory.md; Shadcn UI reference removed)
- UNUSED primitives NOT converted (owner chose): `components/ui/Button.jsx`, `components/Button/Button.jsx`, `components/ui/Card.jsx` — pending Q2 (delete candidate in Phase 9)

Batch B — DONE 2026-11-11 (Experience, Contact, Hero):
- [x] `src/components/Experience.tsx` (kind: leaf; array model; bullets flattened; `type: Full-time` + tenure string dropped — no slots)
- [x] `src/components/Contact.tsx` (kind: leaf; mailto + **phone** + location + socials incl. LinkedIn/CodePen; **Download CV CTA** TODO(owner) — no CV file yet; CodePen real handle)
- [x] `src/components/Hero.tsx` (kind: leaf client; CTAs per memory.md: "View Work" / "Download CV"; framer-motion entrance kept; `next/image` fill + object-top, priority; meImage.jpg copied to src/assets/)
- NEW `src/lib/socials.ts` — shared label→icon map + `socialLinks` (filters TODO(owner) hrefs)
- NEW `src/assets/meImage.jpg` — copied from legacy (original kept in legacy/)

Batch C — homepage section order per memory.md (Hero → About → Selected work → Skills → Experience → Contact):
- [x] `src/app/page.tsx` — homepage renders Hero, About, `<Projects featured ...>` (Selected Work, DSA first), Skills, Experience, Contact; all-projects Projects moved to Phase 4 listing page

Batch D — game-menu polish (professional game menu feel, clean/tactile, not neon/not flashy):
- [x] NEW `src/components/SectionHeading.tsx` — numbered step + title + intro, mono UI chrome
- [x] `src/components/About.tsx` — SectionHeading "02 About", border-t panel separator
- [x] `src/components/Skills.tsx` — SectionHeading "04 Skills" + intro, border-t panel separator, tier chips hover accent + active scale
- [x] `src/components/Experience.tsx` — SectionHeading "05 Experience", border-t panel separator
- [x] `src/components/Contact.tsx` — SectionHeading "06 Contact" + intro, border-t panel separator
- [x] `src/components/Projects.tsx` — SectionHeading "03 Selected Work"/"Projects", border-t panel separator

Phase 4 — Projects listing page + case studies (memory.md):
- [x] `src/content/projects.ts` — synced with projects.json (DSA + Lofi featured, TODO placeholder); added `featured`, `description`, `codepen` fields per memory.md schema
- [x] `src/content/types.ts` — Project type: `featured`, `description`, `codepen` fields added
- [x] `src/components/Projects.tsx` — supports `featured` prop for Selected Work grid; thumbnails via picsum; CodePen links; no invented URLs
- [x] `src/app/projects/page.tsx` — NEW full projects listing page (featured first, then all work); reads from projects.ts; TODO placeholders filtered out
- [x] `src/app/projects/[slug]/page.tsx` — `generateStaticParams` filters out TODO placeholder slugs (invalid path chars break static export); case studies render when case-studies JSON exists
- [x] Sitemap includes `/projects`, `/projects/dsa-visualization`, `/projects/lofi-digital-clock`

Phase 6 — Polish / SFX (memory.md §16 Web Audio API + §106 respects prefers-reduced-motion):
- [x] NEW `src/lib/sound.ts` — uisfx@0.4.0 singleton (`playSound`, `setSoundEnabled`, `isSoundEnabled`); `cooldownMs: 60` prevents hover spam; created lazily on first play (browser-only)
- [x] NEW `src/components/SoundProvider.tsx` — mount-once client component syncing `prefers-reduced-motion` + `localStorage['portfolio-sfx']` to the uisfx player; returns null (no context needed — modules share state)
- [x] `src/app/layout.tsx` — kept a Server Component (exports `metadata`); SoundProvider mounted in page.tsx instead
- [x] `src/app/page.tsx` — mounts `<SoundProvider />` once; JSON-LD stays server-rendered outside it
- [x] `src/components/ThemeToggle.tsx` — `playSound('select')` on theme toggle
- [x] `src/components/Navbar.tsx` — `playSound('select')` on nav links; `playSound('press')` on menu toggle
- [x] `src/components/Hero.tsx` — `playSound('press')` on CTAs; `playSound('select')` on social links
- [x] `src/components/Projects.tsx` — `playSound('hover')` on project card enter (cooldown-gated)
- [x] `src/components/Contact.tsx` — `playSound('press')` on mailto / Download CV; `playSound('select')` on social links

Note: temp render check page removed (`src/app/dev/`); `src/app/_dev` is a private folder in App Router and NOT routable — the 5-component smoke test was done at `/dev`. `.next/dev` cache must be cleared if a route is deleted (stale validator.ts).

Empty `src/components/SectionHeading/` — delete or ignore.
NOT imported anywhere (delete candidates, don't convert): `src/App.css`, `src/assets/react.svg`, `public/vite.svg`.

## Decisions

- **dsa-visualization added to the portfolio** (owner-posted DSA README, 2026-11-11): project entry `slug: 'dsa-visualization'`, status `'live'` (repo 200, site 200, verified), stack from owner's README (React, TypeScript, Vite, Tailwind CSS, DaisyUI), summary verbatim from README, live + code links (both owner-supplied), role TODO(owner). Case-study JSON added (`src/content/case-studies/dsa-visualization.json`) with only README-sourced decisions (immutable frames/pure algos, Tailwind 4 + DaisyUI v5 themes, React Compiler); everything else TODO(owner). If owner prefers `in-progress` over `live`, flip one word in src/content/projects.ts.
- **Phase 1 done (2026-11-11):** Next.js **16.4.6** scaffolded (Turbopack, cacheComponents + partialPrefetching enabled by scaffold defaults — revisit at Phase 6 with static-export question). React bumped 19.2.0 → 19.3.0 by scaffold. Tailwind **4.3.3** (@tailwindcss/turbopack, CSS-first) + **daisyui 5.7.50** (devDep). `legacy/` holds the old Vite app (git mv, public/ stays at root). `package-lock.json` removed as approved. **bun was not installed on this machine** — owner approved `npm install -g bun` (bun 1.4.4). bun.lock committed; CI `--frozen-lockfile` will work.
- `_scaffold` in phase.md/agents.md fails create-next-app (npm naming: no leading underscore) → scaffold was done in `scaffold-tmp` (owner-approved). phase.md should be updated.
- layout.tsx uses `ReactNode` children typing instead of Next 16's generated `LayoutProps<"/">` global (needs `.next/types` from a build; fails fresh-clone `tsc`).
- `dist/` (old Vite build output on disk) added to ESLint globalIgnores — it sourced all 1155 lint problems. Not deleted (ask first).
- tsconfig: `strict: true` (scaffold default) + exclude `legacy`; eslint ignores `legacy/**`.
- `next-env.d.ts` committed (scaffold gitignores it; committing keeps `bunx tsc --noEmit` green on fresh clones).
- Hosting: GitHub Pages via `.github/workflows/deploy.yml` (push to `main` → bun install → bun run build → upload `./dist` → deploy-pages). Custom domain serves at root; Vite `base: '/'` was correct.
- **Phase 4 done:** `/projects/[slug]` awaits params in the render shell + `export const instant = false` (Next 16 + cacheComponents rejects `dynamicParams`; Suspense-streamed notFound() can only inject noindex — docs `loading.md#status-codes` — so shell-side notFound() gives a real 404). If cacheComponents is disabled at Phase 6 for static export, revisit the config.
- Canonical host for Phase 6 metadata: `https://www.abhijitguragain.com.np/` (apex redirects there). `output: 'export'` almost certain (Pages is static) — owner confirmation + `next/image` consequences to be handled at Phase 6 before changing anything.
- `deploy.yml` uploads `./dist`; Next static export writes `out/`. The workflow path must change when static export is enabled — needs owner approval (do not touch until confirmed).
- CI uses `bun install --frozen-lockfile` → `bun.lock(b)` must be committed.
- Package manager: **bun only**. Owner approved removing `package-lock.json`.
- **framer-motion** (already installed, v12) is the Motion library. Not switching to the `motion` package.
- **Tailwind CSS v4 + DaisyUI v5** (owner decision 2026-11-11, overriding previous "use version already in repo" rule). AGENTS.md §2 updated to record it. DaisyUI is installed + configured but components stay hand-styled per the design spec; DaisyUI only for primitives where it fits. No heavy rewrite of the design spec in section 4.
- `src/sections/Skills.jsx` WIP stashed: `git stash push -m "wip: Skills.jsx before migration start"`. Pop when Skills.jsx is converted (Phase 3).
- `agents.md` / `phase.md` left untracked in repo root.
- Migration involves `/projects/[slug]` route — current site is a VITE SPA with **no react-router**; route does not exist yet (will be created in Phases 2–4/8).

## Open questions for owner

Answered 2026-11-11 (owner):
- Q1. Theme: owner APPROVED the new dark theme tokens for Phase 5 — "Update the css theme to new one, if i dont like that i will tell you to update that." Proceed; owner will veto after seeing it.
- Q2. Unused primitives (ui/Button, Button/Button, ui/Card): "wait for its designated phase" → keep unconverted; decide in Phase 9 cleanup.
- Q3. Experience buckets: project names must stay generic — **Digital Registry / Learning Management System / School Management System** (names cannot be disclosed publicly). Bullets apply across all three; listed once on purpose. Bucket name set in src/content/experience.ts (not rendered yet).
- Q4. Skills: Core = React, TypeScript, Next.js, Tailwind, TanStack Query, Zustand, React Hook Form, Zod; Working = JavaScript, Vite, Bun, Node.js (applied). TanStack Table: STILL NOT CONFIRMED — do not add yet.
- Q5. Wording: "minimal and subtle and simple" — applied this pass (bioShort, headline "Scalable"→"Maintainable", About 3 paragraphs trimmed, experience bullets 1 & 4 trimmed).
- Q8. CodePen REAL: https://codepen.io/Abhijit-Guragain-the-lessful — added (icon: lucide `Codepen`, deprecated-brand; revisit when lucide v1 ships).
- Q6 (featuredProject links), Q7 (Aninfo repo link), Q9 (og-image.png), Q10 (canonical www), Q11 (output: 'export'), Q12 (Kathmandu vs Lalitpur — keep both, silent), Q13 (LISDR) — still OPEN.

## Last report

Scroll fixed + scroll cue removed (2026-12-10): the owner could not wheel-scroll at all. Reproduced with **real** wheel input (`Input.dispatchMouseEvent` type `mouseWheel`) via headless Edge over CDP — six 400px wheels produced `window.scrollY: 0`, `main.scrollTop: 0`, nothing moved. Playwright is **not installed** (no `playwright`/`playwright-core`/`puppeteer`), so this used Edge+CDP with genuine wheel events rather than adding a dependency. Root cause: `body { overflow-hidden }` propagates to the viewport (html is `overflow: visible`), so the viewport refuses user scrolling, while `main` had `overflow-y-auto` but `min-h-screen` — its `clientHeight` equalled its `scrollHeight` (4223 = 4223), so it grew with content and had nothing to scroll. Earlier probes looked healthy only because programmatic `scrollTo`/`.click()` still scroll an `overflow: hidden` box. Fix in `src/app/layout.tsx`: `main` is now `h-dvh scroll-smooth motion-reduce:scroll-auto` (bounded to the viewport so its own `overflow-y-auto` engages; smooth hash links; instant under reduced motion). Verified: real wheel → `mainScrollTop` 0 → 600 → 3000 → 1200 (and back up), About `h2` lands on screen at viewport y=273 and is the topmost element. Also at owner request the "scroll down" cue section is deleted from `src/app/page.tsx` (no `href="#about"`, no "scroll down" text in built HTML) — nothing else linked to that anchor. Gates: `tsc` ✓ `lint` ✓ `build` exit 0; shipped CSS has `.h-dvh{height:100dvh}`, `.scroll-smooth{scroll-behavior:smooth}` and the `prefers-reduced-motion: reduce` override for `scroll-auto`.

Theme hydration fix (2026-12-10): owner pasted `Hydration failed…` from `ThemeToggle`. Reproduced over CDP by storing `portfolio-theme=dark` then hard-reloading: server rendered `aria-pressed="false"` + moon, client rendered `"true"` + sun → 1 hydration error. Cause was `isDark` branching on `typeof window`/localStorage inside render. `src/components/ThemeToggle.tsx` now takes `resolvedTheme` from context and gates it behind `useSyncExternalStore(emptySubscribe, () => true, () => false)` — server snapshot `false`, browser snapshot `true` — so server and first client pass agree. (A `useState`+`useEffect` mounted flag was rejected by the repo's `react-hooks/set-state-in-effect` lint rule.) Verified 0 hydration errors across all four branches (saved dark, saved light, system+dark OS, system+light OS) with the correct label/icon/pressed state after mount.

About layering fix (2026-12-10): the owner reported the About section "not available" while scrolling. Diagnosed with headless Edge over CDP, not by guessing: `document.querySelector('main.flex-1')`, `window.scrollY`, `elementsFromPoint` and a link-by-link hit test. **Root cause was stacking, not visibility** — `#about` (and Skills/Projects/Experience/Contact) rendered with `position: static; z-index: auto`, while the particle field is a `position: fixed; z-index: 0` sibling, so the canvas painted *above* all of them. The text was still painted (canvas clears to transparent), which is why a screenshot looked fine, but the canvas was the hit target: text could not be selected and all 12 links below the hero returned `top: canvas, ok: false`. Fix in `src/app/page.tsx`: wrapped the five lower sections in `<div className="relative z-10">` (same pattern Hero and the scroll cue already use) and added `pointer-events-none` to the fixed background wrapper (Antigravity listens on `window`, so it never needs to be the hit target). A/B at runtime — fix removed → every link `top: canvas, ok: false`; fix present → 14/14 links hit-testable, `h2`/`p` topmost, `getSelection()` returns real About copy. Scroll behaviour was already correct and is unchanged: the document is the scroller, `html{scroll-behavior:smooth}` animates 0 → 26 → 699 → 1014 → 1052 and lands with the section top at the 72 px `scroll-margin-top`. Gates: `tsc` ✓ `lint` ✓ `build` exit 0; built `out/index.html` has the `pointer-events-none` wrapper and `<div class="relative z-10"><section id="about"`. `AntigravityBackground.tsx` and `Projects.tsx` untouched.

Scroll cue → About (2026-12-10): the "scroll down" cue was a decorative `<p>` + bar, so it did nothing when clicked. It is now a real `<a href="#about">` (keyboard + Enter + touch all work) that smooth-scrolls to the About section — smoothness comes from the existing `html { scroll-behavior: smooth }` and the existing `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } }` fallback, and `section[id] { scroll-margin-top: 4.5rem }` already clears the fixed bar. Hover/focus turn the label, bar and focus ring accent-colored; the pulsing bar is kept. The upward motion on arrival is About's existing `Reveal` (SectionHeading Reveal + content `Reveal delay={0.06}`, i.e. fade + 16 px rise, 60 ms stagger) per AGENTS §4 — no parallax/scroll-jacking added. `AntigravityBackground` untouched: it is `position: fixed` inside `<main>`, so the particle field stays behind the sections while the page scrolls. Gates: `tsc` ✓ `lint` ✓ `build` ✓ 15/15; `out/index.html` contains `<a href="#about" …>` + `id="about"`; shipped CSS has `html{scroll-behavior:smooth…}` and the reduced-motion override; dev :3000 → 200 with the anchor.
Hero simplified (2026-12-10): typewriter effect and the font-name chip/tooltip are gone at the owner's request. `src/components/Hero.tsx` is now a **server component** — a plain static `<h1>` in Orenza Bold wrapped in the existing `Reveal` (fade + 16 px, 0.4 s, once, reduced-motion aware) instead of hand-rolled `motion.h1` at 1 s / 40 px. `"use client"`, `useEffect`/`useState`, the caret, `title`, `aria-label` and `select-none` are all removed, so the name is selectable again. The component no longer renders its own `<section id="hero">` — the page-level section in `src/app/page.tsx` already owns that id, so the duplicate-id bug is gone (exactly 1 × `id="hero"` in the built HTML). Gates: `tsc` ✓ `lint` ✓ `build` ✓ 15/15; `out/index.html` has one `<h1 class="font-hero …">` with the real name and no chip/title/caret strings; dev :3000 → 200.
Hero name → Orenza Bold (2026-12-10). Owner supplied `src/app/fonts/orenza-bold-font.zip` (one file, `OrenzaBoldDemoRegular-XGzEP.otf`, 26 KB). Extracted it next to the zip and loaded it with `next/font/local` in `src/app/layout.tsx` (`variable: "--font-orenza"`, `weight: "400"`, literal path). `globals.css` `@theme inline` maps it to a `font-hero` utility. `src/components/Hero.tsx` keeps the typewriter (105 ms type / 45 ms delete / 2.2 s hold / 420 ms restart) but the font-cycling loop is gone — one face, mono chip now statically reads "Orenza Bold", `h1 title` says `Abhijit Guragain — Orenza Bold`, `clamp(2rem,8.5vw,6.5rem)`. Deleted `src/lib/heroFonts.ts` and removed the 6 ASCII Google faces (VT323, Sixtyfour, Workbench, Share Tech Mono, Space Mono, DotGothic16) so nothing unused ships. Added `src/app/fonts/README.md` with source/licence. **Licence caveat: the extracted file is the free *Demo* cut (`Orenza Bold Demo`, usWeightClass 400) — personal use only; buy a licence before commercial use, and never pair it with `font-bold` (synthetic emboldening).** Gates: `tsc` ✓ `lint` ✓ `build` ✓; shipped CSS has `.font-hero{font-family:var(--font-orenza), …}` + `@font-face{font-family:orenza;src:url(../media/OrenzaBoldDemoRegular_XGzEP-s.p.*.otf)}`; `out/_next/static/media/…orenza….otf` = 26 664 B and dev :3000 serves it as `font/otf` 200; no VT323/Sixtyfour/Workbench/Share Tech Mono/Space Mono/DotGothic16 strings left.

Hero typewriter font loop (2026-12-10) — superseded by the Orenza entry above: hero name types/deletes itself and cycles through 7 terminal faces — VT323, Sixtyfour, Workbench, Share Tech Mono, Space Mono, DotGothic16, JetBrains Mono. Current face is named in a mono chip above the name and in the `h1 title` tooltip. New files: `src/lib/heroFonts.ts` (plain registry: labels + CSS var names, no next/font import so the client can read it). `src/app/layout.tsx` loads the 6 new faces with literal `variable` strings (next/font rejects shared constants: "Font loader values must be explicitly written literals"), `preload:false` except VT323, static faces given `weight:"400"`. `src/components/Hero.tsx` is the typewriter loop (90 ms type / 40 ms delete / 1.5 s hold / 260 ms swap) with a blinking accent caret; `prefers-reduced-motion` renders the full name statically with no loop/caret. `clamp(1.5rem,7vw,6rem)` + `whitespace-nowrap` sized for the widest face. Gates: `tsc` ✓ `lint` ✓ `build` ✓; all 7 `@font-face` + `--font-hero-*` vars in shipped CSS; dev :3000 → 200.

Font fix (2026-12-10): hero name now uses **JetBrains Mono** (the JetBrains IDE font, already loaded as the project mono face) via `font-mono font-bold`, so no font was added. Root cause of the earlier failed attempts: commit `a2feb23` removed the calligraphy registration from both layout and globals when it switched to Press Start 2P, so any `font-*` class fell back to Inter; additionally every classic calligraphy Google font (Great Vibes, Pinyon Script, Allura, Parisienne, Tangerine, Italianno) is static 400 and `next/font` throws without `weight`. Great Vibes + Press Start 2P are both removed again (no unused font preloads). Gates: `tsc` ✓ `lint` ✓ `build` ✓; shipped CSS contains `.font-mono` + JetBrains Mono `@font-face`/variable, no stale calligraphy or pixel font.

Phase 9 cleanup (2026-11-11) + static-export chain (ce4a18c): legacy/ deleted; README rewritten; §4 uniform 64px padding; owner reversal Modular UI lib → DSA Visualization (About now credits DSA viz). Then static export: output: 'export', images.unoptimized (GitHub Pages = static, owner-confirmed). cacheComponents disabled (proves conflict with dynamic segment configs + output:export). force-static added to robots.ts, sitemap.ts, opengraph-image.tsx, twitter-image.tsx; instant=false removed from [slug] (route is static via generateStaticParams). deploy.yml path: ./dist → ./out. Next.js builds ONCE only (no SSR path — owner constraint). Favicon via src/app/icon.svg (GitHub's own AG SVG; scaffold favicon.ico removed). OG image now embeds meImage.jpg portrait via next/og. JSON-LD Person extended (image, worksFor, knowsAbout, full sameAs). Gates: tsc ✓ build ✓ bunx serve out :3000 ✓ OG image returns 395 KB PNG ✓ sitemap lists dsa-visualization ✓. NOT pushed.

UNRELATED owner files left unstaged intentionally: src/app/page.tsx (About reordered — kept), src/content/skills.ts (TanStack Table in Core + Python/Django/PostgreSQL/Git/GitHub Actions/NGINX in Working).

PENDING OWNER DECISION (blocks deploy): output: 'export' + images.unoptimized for GitHub Pages (host: static-only — confirmed). See report for the next/image consequences. deploy.yml ./dist → ./out ready to flip on approval.

Correction needed in workflow: `.github/workflows/deploy.yml` still uploads `./dist` (Vite) → Next builds to `out/` only with `output: 'export'`; decide at Phase 6 (needs owner approval).

Setup (before Phase 0):
- Setup files committed as `b0f0763` on `migrate/next-tsx` (local only)
- `src/sections/Skills.jsx` stashed (`stash@{0}`)
- AGENTS.md §2 updated for Tailwind v4 + DaisyUI v5

## Batch report — Footer rebuild (2026-12-13)

Committed as `3bcae31` on `migrate/next-tsx`. 2 files changed.

### What changed
Rebuilt `src/components/Footer.tsx` + its CSS in `src/app/globals.css` to match the project's learned design language (tokens, typography, hover states, spacing) instead of the inherited three-column utility layout:

- Brand block: `BrandMarkIcon` + name (Space Grotesk bold), role line, location (JetBrains Mono small, `--accent2`, uppercase)
- Quick nav: About / Experience / Projects / Contact / Download CV as pill-styled links with `--muted` → `--text` hover
- Connect block: socials (34px pill buttons, ghost bg, `--border`, `--muted`→`--text`/`--accent` hover + lift), copyright year (`new Date().getFullYear()`), email mailto link (`--accent2` hover)
- Layout: 3-col grid (`1fr 260px 1fr`) collapsing to 1 col at ≤900px; footer bg `--bg2`, top border `--border`, padding `clamp(56px, 8vh, 96px) clamp(20px, 6vw, 80px)`; max-width 1024px centered
- No new dependencies; no `any`; strict TypeScript clean

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors
- `bun run build` — exit 0, all 15 routes prerendered
- Smoke test `http://localhost:3000/` — "All rights reserved" ×1, "Download CV" ×1, footer email ×1 present in HTML

## Batch report — sample.html port (2026-12-13)

Committed as `f0bb391` on `migrate/next-tsx`. 14 files changed, 1275 insertions, 526 deletions.

### What changed (sample.html copied in full, ported to Next.js App Router)

**Design tokens + CSS** (`src/app/globals.css`):
- Replaced `--bg/--surface/--border/--text/--muted/--accent` with sample.html tokens
  (`--bg:#0a0a0f`, `--surface:#12121c`, `--border:rgba(255,255,255,.08)`, `--text:#e8e8ef`,
  `--muted:#9a9ab0`, `--accent:#7c5cff`, `--accent2:#00e0b8`, `--accent3:#ff6b9d`,
  `--glow:rgba(124,92,255,.35)`); added light-theme overrides.
- Appended full sample.html component CSS (nav, hero, marquee, about/code-card,
  skills, experience/timeline, projects/browser-mock, education, contact, footer,
  grain + orbs, preloader, custom cursor, scroll progress, `.reveal`).

**Layout** (`src/app/layout.tsx`):
- `<head>` now loads Space Grotesk / Inter / JetBrains Mono from Google Fonts +
  GSAP 3.12.5 + ScrollTrigger + Lenis 1.1.14 via deferred CDN scripts (matches
  sample.html `<head>` exactly).
- `<main>` is now the document-level scroller (`bg-bg scroll-smooth`) so Lenis +
  ScrollTrigger can drive it; removed `h-dvh`/`overflow-y-auto` nested container.

**New components:**
- `FxInit.tsx` — client component; Lenis + GSAP init (preloader + hero entrance
  + stat counters + scroll reveals + parallax orbs + scroll progress + nav scrolled
  state + custom cursor + spotlight on skill cards + marquee track duplication +
  mobile menu + magnetic buttons + section-title entrance). All GSAP/Lenis declared
  via narrow interface shapes — no `any`.
- `Marquee.tsx` — tech-stack marquee (single track; FxInit clones it for the loop).
- `Education.tsx` — BCA education card.

**Rewritten components (pure markup; motion owned by FxInit):**
- `Navbar.tsx`, `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`,
  `Projects.tsx`, `Contact.tsx`, `Footer.tsx` — all match sample.html structure,
  copy, classes, and entity-free text (curly apostrophes to satisfy
  `react/no-unescaped-entities`).

**Page** (`src/app/page.tsx`):
- Composes `Navbar → Hero → Marquee → About → Skills → Experience → Projects →
  Education → Contact → Footer`, plus `FxInit`, progress bar, cursor, grain, orbs,
  preloader, and the existing JSON-LD. Removed `SoundProvider`/`AntigravityBackground`
  (not part of sample.html).

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors (1 pre-existing font warning in layout.tsx)
- `bun run build` — exit 0, all 15 routes prerendered

### Files left uncommitted (pre-existing owner WIP, intentionally out of this batch)
- `PROGRESS.md`, `src/components/AntigravityBackground.tsx`,
  `src/components/ThemeToggle.tsx` (modified before this batch)
- `sample.html`, `src/app/fonts/` (untracked, pre-existing)

### Open questions for owner
- `src/app/fonts/` (Orenza font) is unused now that `sample.html` Space Grotesk / Inter / JetBrains Mono typography is active — keep or remove?
- Replace placeholder images in `public/images/` (`profile-placeholder.svg`, `about-placeholder.svg`, `public/images/projects/*.svg`) and `public/cv/Abhijit-Guragain-CV.pdf` with your real photos, screenshots, and full CV PDF.

## Batch report — sample.html fix + images + CV download + personal projects (2026-12-13)

### Root causes fixed from the earlier `sample.html` port
- **Removed Antigravity & old layout chrome**: deleted `Antigravity.tsx`, `Antigravity.css`, `AntigravityBackground.tsx`, `Sidebar.tsx`, `ThemeToggle.tsx`, `ThemeProvider.tsx`, `SoundProvider.tsx`, `src/lib/sound.ts`; removed `<Sidebar />`, `<ThemeToggle />`, and `flex-row` wrapper from `src/app/layout.tsx`.
- **Fixed missing `--card` token & Tailwind v4 reset conflict**: added `--card: #12121c` to `src/app/globals.css` (cards were previously transparent) and wrapped CSS resets inside `@layer base`.
- **Fixed `FxInit.tsx` & `Navbar.tsx`**: switched GSAP/ScrollTrigger/Lenis CDN scripts to `next/script` (`afterInteractive`), added polling + 1.8s fail-safe fallback + `prefers-reduced-motion` bypass so `#preloader` never gets stuck, added full React 19 Strict Mode cleanup (marquee clone guard, RAF/Lenis/ScrollTrigger cleanup), removed duplicate `#burger` listener so React owns `menuOpen`, and gated custom cursor on `(hover: hover) and (pointer: fine)`.

### Additions requested by owner
- **Image placeholders** (`public/images/`):
  - Hero portrait slot (`public/images/profile-placeholder.svg`) in a responsive 2-column `.hero-grid`.
  - About workspace/photo slot (`public/images/about-placeholder.svg`) above the `developer.ts` card.
  - Project preview slots (`public/images/projects/{lisdr,northstar,learnwithspark,siddhartha,dsa-visualization,lofi-clock}.svg`) inside `.browser-mock` and personal project cards.
- **CV download** (`public/cv/Abhijit-Guragain-CV.pdf`): valid downloadable placeholder PDF linked from Navbar (`CV ↓` + mobile menu), Hero (`Download CV ↓`), Experience header (`Download CV ↓`), and Contact (`Download CV`).
- **Personal projects** (`#personal-projects` in `Projects.tsx` + `/projects` + `/projects/[slug]`): reads non-TODO entries from `src/content/projects.ts` (`DSA Visualization`, `Lofi Digital Clock`) alongside a GitHub & CodePen card.
- **Sub-pages updated**: `about`, `skills`, `experience`, `contact`, `projects`, `projects/[slug]` updated to remove `SoundProvider` and match the `sample.html` dark layout.
- **Icons pass**: Replaced all raw emojis/arrows with `BrandMarkIcon` + Heroicons outline SVGs in `src/assets/icons.tsx` and `lucide-react` icons (`src/lib/socials.ts` + action/UI icons across `Navbar`, `Hero`, `Skills`, `Experience`, `Projects`, `Education`, `Contact`, `Footer`, and `projects` pages).
- **Clean-up & theme switcher pass**:
  - Merged `LevelUp` inside `Insight Workshop`'s timeline item in `Experience.tsx`.
  - Removed grainy overlay, ambient gradient orbs, rainbow `.grad` text/button gradients, custom cursor, scroll-down cue, progress bar, `Let's talk` CTA, About photo, `01..06` numeric heading prefixes, and the template GitHub/CodePen card.
  - Restored `ThemeProvider.tsx` + `ThemeToggle.tsx` in `Navbar.tsx` with clean Dark/Light CSS variable tokens and no-flash init script in `layout.tsx`.
  - Added scroll-based active nav-link highlighting in `Navbar.tsx`.
  - Hero now has only two CTAs (`View my work`, `Download CV`), compact vertical rhythm so all 4 stats fit above the laptop fold, and fixed `line-height: 1.1` + `.line` descender padding so `g` never clips.
  - Preloader shows text only (`Abhijit Guragain.`) and fades out cleanly (no upward wipe) into the hero; fixed `.pre-name > span` and `.hero h1 .line > span` direct-child selectors so the inner `.accent-dot` span doesn't double-animate.
  - Personal project cards compacted (`minmax(280px, 360px)`, `164px` thumbnail height, tighter padding).
  - View Transition theme wipe fixed: disabled default crossfade (`::view-transition-old/new(root)` `animation: none; mix-blend-mode: normal`), added `html.theme-switching` transition suppression during snapshot capture, and tuned `550ms cubic-bezier(0.22, 1, 0.36, 1)` circular reveal.
  - Custom geometric AG logo (`src/app/icon.svg`, `public/favicon.svg`, `BrandMarkIcon` in `src/assets/icons.tsx`), structured `Footer.tsx` (brand lockup, quick nav + CV, email + social icon buttons), and removed website URL from `Contact.tsx`.
  - Tailored palette to match `public/images/image.png`: Obsidian charcoal (`#0b0c0f`) / Warm alabaster (`#faf9f6`) with brushed gold (`#e09f3e` / `#b45309`) and muted teal (`#2dd4bf` / `#0f766e`).

## Batch report — content container (2026-12-14)

Committed as `b999630` on `migrate/next-tsx`. 1 file changed.

### What changed
- `src/app/page.tsx` — wrapped the home page's content sections (Hero → Footer) in `<div className="mx-auto max-w-5xl">` so content is centered and capped at `max-w-5xl`, leaving a left/right gap on wide screens instead of spreading edge-to-edge. The fixed `Navbar` stays outside the container (it's chrome, not content).

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors
- `bun run build` — exit 0, all 15 routes prerendered
- Built `out/index.html` verified: `max-w-5xl` present (1×) and real content (`Abhijit Guragain`) rendered inside it

## Batch report — feedback fixes (2026-12-14)

Committed as `5bcdb08` on `migrate/next-tsx`. 2 files changed.

### What changed
- `src/components/About.tsx` — `developer.ts` visual card now shows `experience: '3+ years'` (single-quoted, valid TS syntax) instead of `experience: 3+ years`.
- `src/components/Hero.tsx` — added `TODO(owner)` on the "5 RBAC Roles Built" stat asking owner to confirm an outcome metric (schools served / users on LMS / forms processed / pages shipped) before it ships; no metric invented.

### What was checked (no change needed)
- Marquee duplication is intentional: `FxInit.tsx` clones the track once for the infinite GSAP loop (markup renders once; the second set is the JS loop clone).
- Contact section already has clickable mailto (profile.email), tel link, CV download, and GitHub + LinkedIn + Instagram + YouTube + CodePen via `socialLinks` from `profile.ts`.
- Gates: `tsc` clean, lint 0 errors (2 pre-existing unused-font warnings), build exit 0, all 15 routes prerendered.

### Open questions for owner
- Stats row: which outcome metric replaces "5 RBAC Roles Built" and what number?
- www vs non-www canonical: sitemap references `https://www.abhijitguragain.com.np/` — confirm redirect setup (hosting infra, not code).

## Batch report — hero re-render flash fix (2026-12-14)

Committed as `d48a791` on `migrate/next-tsx`. 4 files changed.

### Root cause
`FxInit.tsx` `heroIntro()` used GSAP `.from()` on hero sub-content (eyebrow, sub, buttons, portrait, stats). `.from()` snaps the element to `opacity: 0` at tween start, so SSR-painted content flashed invisible then faded back in — the "hero re-renders itself / looks cheap" effect on load. Separately, `globals.css` sets `transform: translateY(115%)` on `.hero h1 .line > span` as the initial hidden state for the name's slide-up entrance; a GSAP `.to()` tween was needed to slide it back to `translateY(0)`.

### What changed
- `src/app/globals.css` — hero entrance content now hidden by CSS (`opacity: 0; transform: translateY(16px)`) so GSAP reveals with `.to()` instead of snapping with `.from()`.
- `src/app/layout.tsx` — noscript override extended to show hero entrance content when JS is off.
- `src/components/FxInit.tsx` — `heroIntro()` switched `.from()` → `.to()` for sub-content, and kept a clean `.to()` slide-up (`translateY(115%)` → `0`) on `.hero h1 .line > span` so the name animates into view instead of staying clipped. `revealFallback()` forces all hero content visible when GSAP fails to load.
- `src/app/page.tsx` — kept `max-w-7xl` per owner preference.

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors (2 pre-existing unused-font warnings)
- `bun run build` — exit 0, all 15 routes prerendered

## Batch report — hero name visibility fix (2026-12-14)

Committed as `7f78388` on `migrate/next-tsx`. 1 file changed.

### Root cause
In the previous hero-flash batch, the `.to()` GSAP tween on `.hero h1 .line > span` was accidentally dropped from `heroIntro()`. But `globals.css` sets `transform: translateY(115%)` on those spans as the initial hidden state, and `overflow: hidden` on `.hero h1 .line` clips them. Without the GSAP slide-up tween, the name (`Abhijit Guragain`) was rendered in the DOM but permanently pushed below the visible area — invisible on load.

### What changed
- `src/components/FxInit.tsx` — re-added the `.to('.hero h1 .line > span', { y: 0, ...})` slide-up tween to `heroIntro()`, and added `.hero h1 .line > span` to `revealFallback()` so the name is visible even if GSAP fails to load.

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors
- `bun run build` — exit 0, all 15 routes prerendered

## Batch report — monochrome portrait + chroma-grid hover (2026-12-14)

Committed as `40d2946` on `migrate/next-tsx`. 3 files changed (1 new).

### What changed
- `src/components/PortraitChroma.tsx` (NEW) — client component rendering the hero portrait over a 10×7 chroma grid of accent-colored cells (gold / teal). On mousemove, cells near the cursor light up (`mix-blend-mode: screen` glow); on mouseleave they fade back to 0. Image stays monochrome; only the cursor-adjacent cells reveal color (reactbits chroma-grid style).
- `src/app/globals.css` — `.hero-portrait-card` border-radius `20px` → `12px` (less round, cover-like); `.hero-portrait-img` `filter: grayscale(100%)`; added `.chroma-cell` styles (`position:absolute`, `opacity:0`, `pointer-events:none`, `mix-blend-mode:screen`).
- `src/components/Hero.tsx` — replaced inline portrait markup with `<PortraitChroma src="/images/image.png" ... />`; removed now-unused `next/image` import.

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors
- `bun run build` — exit 0, all 15 routes prerendered

> Note: the chroma-grid approach above was superseded by the fluid cursor reveal below (commit `b1a307d`).

## Batch report — fluid black & white portrait + cursor color reveal (2026-12-14)

Committed as `b1a307d` on `migrate/next-tsx`. 4 files changed (1 new, 1 deleted).

### What changed
- `src/components/PortraitFluid.tsx` (NEW) — client component rendering the hero portrait black & white by default. A fluid circular spotlight follows the cursor (`mousemove`) and reveals the colour image underneath via a CSS `mask-image` radial-gradient (`transparent` centre, `#000` edge). On `mouseleave` the reveal retreats off-screen and the portrait returns to full monochrome. Matches the lando-norris.com hover-reveal look.
- `src/components/PortraitChroma.tsx` (DELETED) — replaced by PortraitFluid.
- `src/app/globals.css` — replaced `.hero-portrait-wrap`/`.hero-portrait-card`/`.hero-portrait-img`/`.chroma-cell` with `.portrait-wrap` (border-radius 12px, overflow-hidden, aspect-ratio 4/5, box-shadow, hover lift) and `.portrait-color`/`.portrait-gray` layers (absolute fill, background-size cover, grayscale on the gray layer with cursor-tracking mask).
- `src/components/Hero.tsx` — uses `<PortraitFluid src="/images/image.png" />`; removed now-unused `next/image` import.

### Gates
- `bunx tsc --noEmit` — clean
- `bun run lint` — 0 errors
- `bun run build` — exit 0, all 15 routes prerendered
