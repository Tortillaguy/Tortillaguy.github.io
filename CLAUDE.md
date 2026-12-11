# Adrian Cacho - Portfolio Website

## Project Overview

This is Adrian Cacho's personal portfolio website showcasing his work as a creative technologist, visual artist, and full-stack developer based in Venice, California. The site runs the **"Encore" design** (shipped July 2026): a near-black, poster-style landing page with monumental Anton typography, chromatic-fringe accents, and a disciplined acid-green highlight system, plus a matching case-study template for the `/work/*` pages. The design spec is the Penpot file **"cacho.dev"** (design.penpot.app; Penpot MCP server is configured in Claude Code, needs the file open with File → MCP Server → Connect). Page "Home" holds the "Home — Desktop" board (1440 wide) mirroring the Nov 2026 engineering-first homepage; page "Case Study" holds "Case Study — Desktop", the `BlogPost.astro` template built with flex auto-layout and TwelveLabs as sample content (crumb, title, spec strip, YouTube hero, 720px prose with numbered H2s, KEY OUTCOMES panel, prev/next, CTA). Each page also has a 390-wide mobile board beside the desktop one ("Home — Mobile", "Case Study — Mobile"). Penpot exports render text on transparent boards washed out, so give text-holding boards the `bg` fill. Also an `encore` color library and typography styles. Pencil (`portfolio.pen`) is retired — never sync to it. When a visual change lands in code, update the Penpot board too.

**Live Site:** https://cacho.dev  
**Contact:** hello@cacho.dev  
**LinkedIn:** https://linkedin.com/in/agcacho  
**Instagram:** https://instagram.com/cacho.vibez

---

## About Adrian

Adrian Cacho (also known as "Cacho") is an innovative creative technologist with over 10 years of experience building scalable, high-performance web applications and immersive experiences. He has a proven track record of leading engineering teams to deliver high-impact products, including a content management platform that served over 100,000 digital assets at Looking Glass Factory (blocks.glass).

### Professional Identity

- **Visual Artist** - VJ performances at major events including Proper NYE 2024/2025 hosted by CRSSD
- **Designer** - UI/UX design, product design, and mobile-first design systems
- **Developer** - Full-stack engineer specializing in React, TypeScript, Next.js, and 3D web graphics

### Career Highlights

- **Staff Full-Stack Engineer (Contract)** at Othelia Technologies - September 2026 to November 2026
  - Seed-stage narrative-intelligence platform for story franchises
  - Built the TanStack server and web app (Node.js) and the video ingestion pipeline (Gemini frame descriptions, worker-processed jobs)
  - Supported the retrieval chatbot over documents and video; guided the product through its October 2026 GA launch
- **Staff Full-Stack Engineer** at TwelveLabs - April 2026 to August 2026
  - Built the agentic video editor UI for Rodeo, TwelveLabs' first application-layer product
  - Built backend agent tools, GraphQL integrations, and server-side ffmpeg video export
  - Built evaluation systems for the agentic editor and the Rodeo chatbot
- **Staff AI Engineer** at First Resonance - December 2025 to April 2026
  - The company's first AI engineer hire
  - Built an MCP server exposing manufacturing/supply-chain operations to identify production bottlenecks
  - Built internal Claude Code infrastructure (skills, rules, automated tooling) for company-wide AI-assisted engineering
  - Built a Python/LangChain LLM agent for the company website on that same MCP server
- **Senior Full-Stack Engineer** at Napster Corporation (formerly Infinite Reality) - March 2025 to July 2025
- **Senior Full-Stack Engineer** at Looking Glass Factory - May 2023 to March 2025
  - Architected blocks.glass, the first-ever content sharing platform for holograms
  - Handled over 100,000 digital asset deployments
  - Optimized complex Postgres queries, reducing page load times by 70%
- **Full-Stack Engineer** at Parcel - March 2022 to January 2023
- **Full-Stack & DevOps Engineer** at Vertebrae (acquired by Snap Inc.) - August 2020 to March 2022
  - Scaled pipelines to deliver 50,000 digital media assets
- **Senior Unity Developer** at Genies - March 2020 to August 2020
  - Python microservices for the 3D asset pipeline (weeks to under 30 minutes), Unity Asset Bundle DLC, new mobile app architecture
- **Lead Software Engineer** at PortalsXR - January 2019 to January 2020
  - Led team of 6 to launch 6 mobile AR apps for high-traffic live events; on-site production support at Coachella and Music Midtown, 100% uptime for localized, time-coded AR
- **VR Engineer** at Moving Picture Company - February 2018 to February 2019
  - Collaborated with Magic Leap to develop a Spotify application

### Notable Achievements

- VJ'd for Proper NYE 2024 and 2025 hosted by CRSSD in San Diego
- Developed mobile AR experiences for Coachella 2019
- Created Magic Leap + Spotify app using C++
- Built blocks.glass - first content sharing platform for holograms
- Completed Polkadot Blockchain Academy (September 2025)
- Completed Disguise Virtual Production Accelerator (March 2023)

---

## Technical Stack

### Frontend Technologies
- **Frameworks:** React, Next.js, Astro, Svelte
- **Languages:** TypeScript, JavaScript
- **Styling:** Tailwind CSS, DaisyUI, Emotion
- **3D Graphics:** Three.js, React Three Fiber, OGL, WebGL
- **Animation:** Framer Motion, tailwindcss-animate
- **State Management:** Redux, Nanostores
- **Testing:** Playwright
- **Web3:** Web3.js, ethers.js

### Backend Technologies
- **Runtime:** Node.js
- **APIs:** GraphQL, REST APIs, tRPC
- **Databases:** PostgreSQL
- **Languages:** Python, Rust
- **Frameworks:** FastAPI, Substrate
- **AI/ML:** RAG, LangChain

### Infrastructure & DevOps
- **Cloud:** AWS (various services)
- **Containers:** Docker
- **CI/CD:** GitHub Actions, Vercel
- **Hosting:** Heroku, Modal

### Creative Tools
- **3D Modeling:** Blender, Unity, Unreal Engine
- **Live Visuals:** Resolume, Notch, TouchDesigner, Disguise
- **Design:** Figma, Adobe Suite (Premiere, Photoshop, After Effects)
- **Video Processing:** FFMPEG

### Other Tools
- Git, Auth0, Electron, Linear

---

## Site Architecture

### Technology Stack
- **Framework:** Astro 7 (Static Site Generator) — no framework JS on the homepage: the inline hero-reel script plus `src/scripts/shaderFringe.ts` (~4.5 KB)
- **HTML-in-canvas hero:** `shaderFringe.ts` moves `#hero-type` (real DOM) into a `<canvas content="drawable">` and draws it via WebGL2 `texElementSubImage2D`, computing the cyan/magenta fringe per pixel (widens near the cursor and on pointer/scroll velocity, capped at 6 device px; rare glitch bands). Feature-detected — Chrome 157+ only as of Nov 2026; everyone else keeps the CSS `.fringe`/`.fuzzy` classes, which the script swaps for `data-fringe` when it enhances. Runs on `astro:page-load` so ClientRouter navigations re-enhance. The sizzle reel stays underneath, never distorted. `/lab` (noindex, out of the sitemap) is the sandbox for these experiments
- **React island:** `@astrojs/react` exists ONLY for `src/components/CardViewer.tsx`, the React Three Fiber card viewer ported from `PokeMoon-DeFi/nft-frontend`. `BlogPost.astro` hydrates it `client:visible` when a `caseStudies.ts` entry has `models` (GLBs in `public/models/<slug>/`); ~300 KB gz, loaded on that page only. Never import React into homepage sections
- **Styling:** Tailwind CSS 3 with custom `encore.*` design tokens (`tailwind.config.cjs`), wired via plain PostCSS (`postcss.config.cjs`) — the deprecated `@astrojs/tailwind` integration and DaisyUI were removed in the Astro 7 upgrade (Aug 2026)
- **Images:** `astro:assets` with responsive `widths`/`sizes` throughout
- **Content:** Markdown case studies rendered through a data-driven layout
- **Type Safety:** TypeScript (types at `src/types/index.ts`)

### Encore Design Tokens

- Colors (Tailwind `encore.*`): bg `#0B0B0E`, surface `#121217`, line `#26262E`, fg `#F2F0E9`, dim `#8E8E98`, accent `#BFFF38`, cyan `#4FE3FF`, magenta `#FF4BD8`
- Fonts: Anton (`font-display`), Space Grotesk (`font-grotesk`), Space Mono (`font-smono`), IBM Plex Mono (`font-plex`), Inter (`font-inter`). Self-hosted via Astro's Fonts API (`fonts` in `astro.config.mjs`, `<Font>` tags in `BaseHead.astro`, Tailwind families point at the `--font-*` variables); Anton is preloaded and every family gets a size-adjusted fallback, which removed the font-swap layout shifts. No Google Fonts `@import`
- **Green discipline:** `encore.accent` appears ONLY on CTAs, section indexes, years/dates, links, and the hero's `& CODE.` line
- **Chromatic fringe:** cyan/magenta text-shadow pairs (`.fringe-sm` ±1px, `.fringe` ±2px, `.fringe-md` ±3px, `.fringe-lg` ±4px in `global.css`) — offset scales with type size; applied to the hero lockup and all big Anton display type
- No serif, no italic anywhere

### Project Structure

```
   public/
      assets/            # hero.jpg (og:image), PDFs
   src/
      components/
         Header.astro    # Encore nav (root-relative /#anchors)
         Footer.astro    # Two-item mono footer
         SectionHeader.astro  # Poster-header anatomy: rule + green index + Anton title + meta
      sections/          # Homepage sections (mounted by index.astro)
         Hero.astro      # Full-bleed photo, LIGHT,/MOTION,/& CODE. lockup, monumental name at the fold
         Productions.astro    # 03 - featured triptych + gallery cards
         Art.astro       # 02 - asymmetric mosaic
         Engineering.astro    # 01 - quote + credibility rows (link to /work/*)
         About.astro     # 04 - portrait + bio
         Contact.astro   # 05 - LET'S TALK + green CTA
      layouts/
         MainLayout.astro     # Header + slot + Footer (no 3D background)
         BlogPost.astro       # Encore engineering case-study layout (hero, spec strip, outcomes, prev/next, CTA)
         ArtPost.astro        # Encore art case-study layout (hero, MEDIUM/TOOLS strip, WATCH THE PIECE release link, prev/next, CTA)
      pages/
         index.astro     # Homepage: Hero -> Engineering (01) -> Art (02) -> Productions (03) -> About -> Contact
         work/*.md       # Engineering case-study content (content-only; title/meta rendered by layout)
         art/*.md        # Art & motion case-study content (content-only; same rule)
      data/
         caseStudies.ts  # ORDERED engineering case-study registry: slug/title/role/timeline/stack/outcomes -> crumbs + prev/next
         artCaseStudies.ts  # ORDERED art case-study registry: slug/title/medium/tools/heroImage/releaseUrl -> crumbs + prev/next
         engineering.ts  # Homepage credibility rows (source of truth for roles/years where they overlap)
         productions.ts  # Production cards (featured triptych via images[])
         art.ts          # Art mosaic pieces + tags
      styles/global.css  # Fonts, fringe utilities, #case-study prose system (numbered H2s, ruled lists)
      types/index.ts     # Project type (year?, featured?, images?)
   docs/superpowers/plans/   # Implementation plans for the redesign (reference)
   tailwind.config.cjs  # encore.* tokens + font stacks
```

### Key Features

1. **Encore Design System**
   - Poster-style sections sharing one header anatomy (`SectionHeader.astro`)
   - Viewport-height hero: monumental ADRIAN CACHO lands exactly at the fold
   - Hover language: images scale 1.04 and card titles lerp to accent green, 0.2s `ease-encore` (strong ease-out token in `tailwind.config.cjs`). Hover styles only apply on hover-capable fine pointers (`future.hoverOnlyWhenSupported`); scale/translate are `motion-safe:`

2. **Case-Study System**
   - TWO independent registries, deliberately kept separate so art pieces never renumber the engineering crumbs: `src/data/caseStudies.ts` (jobs, `/work/*`, `BlogPost.astro`, `CASE STUDY — NN / NN`) and `src/data/artCaseStudies.ts` (art, `/art/*`, `ArtPost.astro`, `PIECE — NN / NN`). Each layout imports only its own registry, so prev/next never crosses between the two
   - `src/data/caseStudies.ts` is the ordered registry (reverse-chronological) driving crumb numbers (`CASE STUDY — NN / NN`), prev/next nav, and the ROLE/WHEN/STACK spec strip
   - Markdown bodies are content-only; the layout renders title, metadata, KEY OUTCOMES panel, and CTA band
   - Prose styling via `#case-study` in `global.css`: CSS-counter numbered H2s, mono-caps H3s, left-ruled lists

3. **Project Showcases**
   - Featured production renders a 3-photo vertical triptych (`Project.images[]`)
   - Art mosaic keeps deliberate asymmetry (2fr/1fr alternating rows)
   - All data-driven from `src/data/`

4. **Performance**
   - No framework (React) JS on the homepage: only the inline hero-reel script, `shaderFringe.ts` and Astro's ClientRouter; no 3D background
   - `astro:assets` responsive images with explicit `widths` AND `sizes` everywhere (missing `sizes` defeats srcset — this was a real shipped bug, keep it)
   - Sitemap generated; dev server serves unoptimized images — judge performance from `pnpm build && pnpm preview`, never dev

---

## Site Sections

### Hero
Full-bleed autoplay sizzle reel (muted/looped/playsinline; AV1-only: `public/assets/corpo-sizzle3-wide.av1.mp4` + `corpo-sizzle2-portrait.av1.mp4`, the ~65s "CorpoSizzle" reel shipped Dec 2026, edited as two Resolve exports: `CorpoSizzleDesktop3` (1920×1080) and `CorpoSizzleMobile2` (a native 1080×1920 vertical edit, ~59s, scaled to 720×1280 with no crop), reframed against the overlay PNGs in `M:\Video\Sizzle\guides` that mark what the hero crops and where the type sits. The file numbers track the export they came from, so the wide and portrait numbers can differ. The previous `sizzle2-*.av1.mp4` encodes are kept in `public/assets/` on purpose) layered over the festival photo, which stays underneath as the LCP paint and the fallback for browsers without AV1 decode (Safari needs A17/M3+ hardware — those users get the photo), blocked autoplay (iOS Low Power Mode), and `prefers-reduced-motion`. A small inline script in `Hero.astro` gates on `canPlayType` AV1 support, picks the crop at the `sm` breakpoint (≤639px = portrait), swaps live on breakpoint change, skips the download entirely under `prefers-reduced-motion` or Data Saver, crossfades the video in over the photo on first `playing`, and pauses it offscreen via IntersectionObserver; scrim; a `h-11 md:h-16` spacer where the `VENICE, CA` meta used to sit (it is load-bearing — the hero is `flex flex-col justify-between`, so removing the child outright snaps the lockup to the top of the viewport); the `LIGHT, / MOTION, / & CODE.` lockup (fringe on LIGHT, and MOTION,; green & CODE.); monumental ADRIAN CACHO at the fold. Creative-first positioning: visuals lead, engineering is the depth. Reel edit masters (`sizzle*.mov`) and retired H.264 encodes are gitignored in the repo root — re-encode via ffmpeg libsvtav1 (`-an`, `+faststart`, yuv420p; ~1.7 Mbps wide / 800 kbps portrait at 720×1280). The Windows ffmpeg at `C:\ffmpeg` lacks libsvtav1; two-pass `libaom-av1 -cpu-used 4 -row-mt 1` at the same bitrates works (~10–15 min per reel). Map only the video stream (`-map 0:v:0 -dn -write_tmcd 0`) or the Resolve `.mov` timecode track rides along. For quick local previews of a new cut, `av1_nvenc -preset p7 -tune hq -multipass fullres -b:v 1700k` encodes in seconds; ship the libaom encode. When replacing the reel, use new filenames (GitHub Pages caches at `max-age=600` with no immutable control).

### 03 PRODUCTIONS
Featured Proper NYE '25 triptych (three vertical photos) + Disguise VP Accelerator / Seismic / SD Renegade cards. Captions below images, never overlaid; green years.

### 02 ART & MOTION
Six pieces in an asymmetric mosaic (Letting Go, Pyro Demo, Hardstyle Visuals, Oblivion V2, Light It Up, Crystals). Each card is two lines: the name, then the `art.ts` tags rendered in natural case as the card's blurb (`Octane · Blender · EmberGen`) — there is no separate right-aligned mono tags line, and no prose provenance note (`mosaicNote` was removed from `artCaseStudies.ts`). Cards link OUT to each piece's Instagram post (`releaseUrl` from `artCaseStudies.ts`, `target="_blank"`), per Adrian Dec 2026; the `/art/<slug>` case studies still exist and are reachable by URL and prev/next. Mosaic images use the highest-res source available (Dec 2026): the 1080 jpgs, `hardstyle.jpg` at 1440, `light_it_up_hd.webp` from the 1080 render on the NAS, `oblivion_v2_hd.webp` as a 1440×1080 frame of the Notch loop (NAS `GoogleDrive/VibeLabs/My Renders/Fadead/Loops/Oblivion.mp4`). Instagram itself only serves 640–860px, so never pull from there. `crystals.jpg` (611px) has no better source. All 12 entries in `art.ts` have a page; only these six are surfaced in the mosaic, the other six are reachable via prev/next.

### 01 ENGINEERING (WORK)
Credibility rows (company/role left, green years + tags right) linking to `/work/*` case studies. Rows with an optional `image` in `engineering.ts` render that asset as a background band: full row width on mobile, a `left-[36.4%] w-[40%]` band in the empty gutter on desktop. The horizontal vignette is a CSS `mask-image` (NOT a gradient overlay — the row's `hover:bg-encore-surface` has to show through the faded edges), and brightness is deliberately asymmetric — `0.22` on mobile, where text sits on top of the image, `0.5` on desktop, where it doesn't. All rows carry an asset. Othelia (`othelia.png`) is the official wordmark from othelia.com rendered in fg on the page bg at 1600×420, since the product sits behind a login. TwelveLabs (`twelvelabs.png`) and First Resonance (`first-resonance.png`) are crops of the companies' own public marketing imagery — the Rodeo launch key art and an ION Factory OS dashboard shot — since neither case study ships a first-party photo. The band flatters near-black sources with a centred subject — `twelvelabs.png` is the reference (already ~3.8:1, background at the page's own black, so the vignette disappears and the subject reads as floating in the row) — and punishes light, text-dense screenshots: `first-resonance.png` and `infinite-reality.webp` are the two weak ones, sliced mid-glyph and lighter than the rows around them. Linked rows carry an always-visible green `→` (far right; nudges right on hover while the company name lerps to accent). Every row is linked (Coachella AR, the last unlinked row as of Aug 2026, now points at `/work/coachella`). Framing (Nov 2026 repositioning, engineering-first): "I build software people can see." Nav is EXPERIENCE · ART · SHOWS · ABOUT · CONTACT. No view toggle in the header; the `/dev` consulting page and `offers.ts` were deleted (Nov 2026).

### 04 ABOUT
Iceland portrait (top-anchored crop) beside Adrian's own bio (three paragraphs, all one style: Space Grotesk regular, fg, 16px with 17px at ≥1440 so the text block matches the 560px portrait). No header meta.

### 05 LET'S TALK
No blurb: the green `HELLO@CACHO.DEV →` CTA sits right-aligned in the section-header row (SectionHeader takes an optional right-side slot; on mobile it wraps below the title, full width), then socials (Instagram/LinkedIn/Resume), two-item mono footer (stacked on mobile).

### /work/* Case Studies
Markdown write-ups in the Encore case-study template (see Case-Study System above). Adding one = add the md file AND a registry entry in `caseStudies.ts` — unregistered slugs render without hero/crumb/nav.

### /art/* Case Studies
Twelve markdown write-ups in the Encore art template, one per `art.ts` piece. Adding one = add `src/pages/art/<slug>.md` (layout `../../layouts/ArtPost.astro`) AND an `artCaseStudies.ts` entry AND point the matching `art.ts` `link` at `/art/<slug>`. Bodies carry `<!-- TODO(adrian): ... -->` placeholders wherever a statement of personal intent belongs — they were written from the image, the toolchain, and the release target only, so intent was deliberately left for Adrian rather than invented.

---

## Development

### Commands

```bash
# Install dependencies
pnpm install

# Start development server (with network access)
pnpm dev

# Alternative dev server
pnpm start

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run Astro CLI commands
pnpm astro
```

### Development Notes

1. **Adding a Case Study**
   - Engineering goes in `src/pages/work/` + `caseStudies.ts`; art goes in `src/pages/art/` + `artCaseStudies.ts`. Never mix the two registries
   - Add `src/pages/work/<slug>.md` (content only — no H1, no date line; the layout renders those)
   - Add a registry entry in `src/data/caseStudies.ts` in the correct chronological position (crumb numbers and prev/next derive from array order)
   - If it's a job, add/update the matching `src/data/engineering.ts` row — roles/years must agree between the two files
   - Trailing "Tech Stack / Role / Key Outcomes" markdown blocks are forbidden — that metadata lives in the registry

2. **Adding Productions or Art**
   - `src/data/productions.ts` / `src/data/art.ts`; images to `src/assets/` (webp preferred); use `images: []` on a production for a multi-photo featured card

3. **Modifying Styles**
   - Tokens in `tailwind.config.cjs` (`encore.*`); utilities and `#case-study` prose in `src/styles/global.css`
   - Respect the green discipline and fringe scale rules (see Encore Design Tokens above)

4. **Claude Updates**
   - Update this CLAUDE.md accordingly when making notable changes to the codebase
   - Match the surrounding code's comment density, naming and idiom

---

## Design Philosophy

Adrian's portfolio reflects his unique position at the intersection of technology and art:

1. **Light as Material** - chromatic fringe, photographic light, and one acid-green accent doing signal work — effects speak, copy stays straight
2. **Monumental Restraint** - huge Anton type contained within margins; darkness and scale without generic brutalism
3. **Creative-First, Engineering as Depth** - visuals convert event/brand clients; the engineering section is the proof that closes
4. **Performance** - static generation, no framework JS on the homepage, responsive images

---

## Education

- **University of California, Davis** - June 2015
  - Technocultural Studies B.A.
  - Film & Television B.A.
- **Disguise Virtual Production Accelerator** - Los Angeles, CA - March 2023
- **Polkadot Blockchain Academy** - Bali, Indonesia - September 2025
  - D'Apps Development

---

## Industry Knowledge

Augmented Reality, Virtual Reality, Web3, CI/CD, DevOps, LookDev, Art Pipelines, Product Design, Project Management, Live Events, Visual Production, Interactive Installations, AI/ML, RAG

---

## AI Assistant Context

### When working with this codebase:

1. **Technology Choices**
   - Astro static generation; no framework (React) JS on the homepage
   - Tailwind with `encore.*` tokens — never hardcode colors that have a token
   - `astro:assets` for all content images (always set `widths` AND `sizes`)

2. **Deployment**
   - GitHub Pages via the "Github Pages Astro CI" workflow — every push to `main` deploys cacho.dev (~1 min)
   - There is no staging: merging to main IS shipping

### Common Tasks:

- **Add a case study:** md file in `src/pages/work/` + registry entry in `src/data/caseStudies.ts` (+ `engineering.ts` row if it's a job)
- **Add a production/art piece:** `src/data/productions.ts` / `src/data/art.ts`
- **Change colors/type:** `tailwind.config.cjs` tokens + `src/styles/global.css` utilities
- **Change section layout:** the section file in `src/sections/`
- **Host an unlisted file** (a Gumroad cover, an image an external service needs by URL): put it under `public/p/<random token>/`. GitHub Pages lists no directories and nothing links there, so only people with the URL find it. Never link these from the site. Existing, all Gumroad covers for the Synapse Grid VJ pack (Dec 2026), in `p/jIchTrf7Bvto/`: `synapse-grid-cover.png`, `synapse-grid-hap-cover.png`, `synapse-grid-4k-cover.png`
- **Update the resume:** the live `public/assets/Resume.pdf` is built from `~/repos/ai-job-search/cv/main_cachodev_staff_software_engineer.html` (`uv run tools/build_cv_html.py <that file>` in ai-job-search) and copied in. Do NOT run `pnpm resume:site` — it overwrites the PDF with the older markdown-converter output

---

## Notes for Future Development

- On Astro 7 (upgraded from 4 in Aug 2026: `ViewTransitions` → `ClientRouter`, markdown now rendered by Sätteri, Tailwind 3 via `postcss.config.cjs`). Astro 7 requires Node >= 22.12 — the deploy workflow's `withastro/action@v4` defaults to Node 22, keep them compatible
- Site features custom animations that may need performance optimization for mobile
- `pnpm-workspace.yaml` (`allowBuilds` for esbuild/sharp) is required - `pnpm build` fails at the install preflight without it
- `public/assets/Resume.pdf` (linked from Contact) is the 2-page HTML CV from ai-job-search (`cv/main_cachodev_staff_software_engineer.html`, since Dec 2026; a Typst CV before that), NOT generated from `resumes/site.md`. `resumes/site.md` + `pnpm resume:site` are legacy; running it is a regression
- The tailored variants in `resumes/` (`3D.md`, `frontend.md`, `full-stack.md`) are still stale - no TwelveLabs or First Resonance. Note `full-stack.md` also carries a wrong title line ("Senior Unity Developer | 3D Graphics Engineer")
- `public/assets/Experience.pdf` is a LinkedIn profile export, not generated by the converter
- The Aug 2026 dependency refresh deleted all orphaned pre-Encore code (React/Three/Svelte components, Skills/Projects sections, DaisyUI). `About.astro` is live (mounted as section 04). Homepage client JS remains: hero-reel inline script + Astro's ClientRouter/prefetch
- **VJ loop pack funnel (Dec 2026):** the site is part of the traffic funnel for the Synapse Grid VJ loop pack on Gumroad (vibelabs.gumroad.com, product `synapse-grid-previews`). The funnel plan and its checklist live in `~/repos/ai-job-search/networking/PLAN.md`, under "Track 4". When working on the portfolio, read that section and bring up any open item that touches cacho.dev: a loops/visuals page or production card linking the Gumroad product, the pack's loops in the Art & Motion section, and the booking page. Tag every Gumroad link from the site with `?utm_source=cachodev`, so Gumroad's analytics can attribute visits and sales to it
