# Design Reference & Visual Specification — *The AI Odyssey*

> **Status:** Approved baseline specification spanning **Phase 5** (`About Me`, `Technical Expertise`), **Phase 6** (`Selected Work`, `Featured Project`, `Case Study Template`), **Phase 7** (`My Journey`, `Professional Experience Timeline`, `Education Timeline`), and **Phase 8** (`Recognition`, `Hackathon Bento Gallery`, `Certifications Gallery`, `Fullscreen Document Viewer`).
> Do not invent unrelated layouts, decorative SaaS dashboards, fake proficiency meters, or unverified personal/project data outside this specification.

---

## 1. Mandatory Design References & Inspection Record

| Role | Reference URL | Inspection Scope & Viewport Captures |
| --- | --- | --- |
| Primary cinematic reference | `https://www.dungyov.com/` | Desktop (`1440×900`) — palette, display typography, restrained dark-room WebGL depth |
| About Me layout reference | `https://dennissnellenberg.com/about` | Desktop (`1440×900`, hero + two-column section) & Mobile (`375×812`) |
| Featured Project showcase & Work categories | `https://tamalsen.dev/` | Desktop (`1440×900`) & Mobile (`375×812`) |
| Selected Work editorial listing & filtering | `https://dennissnellenberg.com/work` | Desktop (`1440×900`) & Mobile (`375×812`) |
| Professional Experience timeline reference | `https://brittanychiang.com/#experience` | Desktop (`1440×900`, date-rail + role/company + concise impact & stack chips) & Mobile (`375×812`) |
| Education timeline reference | `https://codewithsadee.github.io/vcard-personal-portfolio/` | Desktop (`1440×900`, icon-headed `1px` vertical spine & illuminated milestone nodes) & Mobile (`375×812`) |
| Recognition Bento gallery reference | `https://etchedy.com/library/bento-lightbox-gallery/` | Desktop (`1440×900`) — asymmetric mixed-span (`2×2` hero + supporting tiles) lightbox gallery |
| Fullscreen lightbox viewer reference | `https://photoswipe.com/` | Desktop (`1440×900`) — asymmetric Bento photo showcase & accessible zoom/swipe lightbox viewer |
| Certificate showcase reference | `https://gokulportfolio.tech/` | **Inaccessible (`ERR_CONNECTION_REFUSED`)** — documented limitation; fixed 2-column non-cropped certificate grid specification applied |

### Reference Inspection Method & Access Note

- Automated reference inspection was initially attempted with the built-in browser subagent, which could not attach because the local desktop Chrome instance did not have remote debugging (`DevToolsActivePort`) enabled.
- All reference URLs (`dungyov.com`, `dennissnellenberg.com/about`, `dennissnellenberg.com/work`, and `tamalsen.dev`) were subsequently inspected via isolated headless Chrome CDP scripts across desktop (`1440×900`) and mobile (`375×812`) viewports.
- On `https://www.dungyov.com/`, the timed capture fell during its loader stage (`DUNGA 95%` over `rgb(18, 16, 16)` with geometric sans/display typography), which aligns with the persistent `#08080a` / `#eceae3` space environment, `Unbounded` + `Space Grotesk` typography, and hairline aesthetic already established in Phases 1–4.
- **Phase 6 Access & Asset Note:** `https://dennissnellenberg.com/work` desktop filter bar, hairline tabular listing, and mobile stack along with `https://tamalsen.dev/` Featured Project (`Tryotel App` + `View Project`) showcase loaded cleanly in headless Chrome CDP. Because no binary screenshots or repositories are yet supplied for provisional projects (`CrowdSense`..`Jarvis AI Assistant`), Phase 6 uses a verified architectural overview panel on `The AI Odyssey` featured frame and explicit inline expandable drawers on mobile/touch viewports instead of synthetic imagery or cursor-only hovers. With Next.js `cacheComponents: true` enabled in `next.config.ts`, `generateStaticParams()` restricts static prerendering to published slugs (`the-ai-odyssey`) while `notFound()` streams the 404 fallback boundary cleanly for unpublished slugs in production.
- **Phase 7 Access & Provisional Data Note:** `https://brittanychiang.com/#experience` and `https://codewithsadee.github.io/vcard-personal-portfolio/` loaded cleanly across `1440×900` and `375×812` viewports in headless Chrome CDP. Both timelines share a unified left `1px` vertical rail with header icons and sequential milestone dot activation inside `<ChapterSection id="experience" chapterIndex={4}>`. Education displays verified institution (`GLA University, Mathura`) and degree (`B.Tech in Computer Science & Engineering`) while omitting unverified duration, CGPA, and achievements; provisional internship records remain gated off production display (`verified: false`) without rendering fabricated credentials or placeholders.
- **Phase 8 Access & Asset Note:** `https://etchedy.com/library/bento-lightbox-gallery/` and `https://photoswipe.com/` loaded cleanly in headless Chrome CDP (`1440×900`). `https://gokulportfolio.tech/` refused connection (`ERR_CONNECTION_REFUSED`), so per Design Lock rules the Certificates Gallery follows the fixed 2-column desktop / 1-column mobile non-cropped specification (`object-contain`, preserved natural aspect ratio). Genuine uploaded PDF certificates are stored verbatim in `public/assets/certificates/` and rasterized at native aspect ratio into `public/assets/certificates/thumbs/` via PyMuPDF (`fitz`) solely for fast lazy-loaded thumbnails while keeping original `.pdf` documents directly openable and downloadable in the viewer. Empty categories (currently `Internships`) and unpublished records stay hidden from production rendering.

---

## 2. Section Specifications

### 2.1 Section 1 — About Me (`#about` · Chapter `02`)

Follows the editorial composition of **Dennis Snellenberg's About page**:

- **Eyebrow / Section Label:** Small monospace index + title (`02 / ABOUT ME`) aligned above the headline.
- **Editorial Headline:** Two-line high-impact display headline (`"Building software."` / `"Engineering intelligence."`) with tight leading (`~0.98–1.05`) and masked line-by-line scroll entrance.
- **Divider with Orbital Indicator:** Full-width `1px` `border-hairline` horizontal divider directly beneath the headline, intersected at the right third on desktop (centered/offset cleanly on mobile) by a circular meridian/globe badge styled strictly in portfolio hairline + signal tokens (`border-hairline-strong`, rotating meridian arcs synced to scroll).
- **Two-Column Desktop Composition (`lg:grid-cols-12`, ~`5:7` editorial asymmetry):**
  - **Left Column (~38–42% width):**
    - Minimal directional glyph indicator (`→`) with subtle horizontal hover/scroll shift.
    - Concise, verified narrative paragraphs describing engineering principles, AI/ML engineering focus, and interactive systems mindset.
    - **Academic Background Block (strictly conditional):** Rendered only when verified education details are supplied in `PERSONAL_PROFILE.about.education`; when unconfigured (`null`), omitted cleanly without placeholder university names, degrees, GPAs, or dates.
    - Subdued metadata / studio-grade closing note underneath in `text-ink-muted`.
  - **Right Column (~58–62% width):**
    - **Verified Portrait Rule:** Renders a tall vertical (`aspect-[4/5]`) portrait frame with subtle `ScrollParallax` and cinematic `clip-path` wipe **only** when `PERSONAL_PROFILE.portrait.src` is provided and loads cleanly.
    - **Unconfigured Fallback (`portrait.src === null`):** Never inserts stock imagery, avatars, or synthetic faces. Instead, keeps a composed typographic architecture with an understated `1px` hairline spatial focal index (role, base domains, chapter coordinates, and quick anchor actions) balanced cleanly to preserve the editorial two-column proportions without visual clutter.
- **Mobile Layout (`< 1024px` / `375px`):** Stacks cleanly into a single vertical column: numbered eyebrow → display headline → hairline divider + scaled orbital badge → editorial intro (+ portrait below when configured).

### 2.2 Section 2 — Technical Expertise (`#skills` · Chapter `03`)

Follows the visual language of **Tamal Sen's "My Expertise"** section, adapted into a balanced **2×2 bordered architectural grid**:

- **Section Header:** Centered on desktop (`md:text-center` / crisp top margin) with small monospace eyebrow (`03 / TECHNICAL EXPERTISE`) and bold display heading (`"My Expertise"`).
- **Architectural Grid (`grid-cols-1 md:grid-cols-2`):**
  - Single shared `1px` outer border (`border border-hairline-strong`) divided internally by crisp `1px` horizontal and vertical hairline dividers (`divide-y md:divide-y-0`), avoiding separate floating SaaS cards, heavy gradients, shadows, or rounded pill soup.
  - Strictly **4 cells** corresponding to the approved expertise domains:
    1. `01` — **Software Engineering**
    2. `02` — **Artificial Intelligence & Machine Learning**
    3. `03` — **Full-Stack Development**
    4. `04` — **Developer Tools**
- **Cell Anatomy (faithful to Tamal Sen reference):**
  - **Top Row:** Custom minimalist outline SVG icon (`strokeWidth="1.35"`, clean `28px–32px` frame) paired with a bold 2-line category heading. The primary line carries a subtle lower-half accent bar highlight behind the text (`bg-signal/20`), preserving legibility across Dark and Light themes without neon glare.
  - **Body Frame:** Subdued monospace open/close editorial markers (`<h3>` / `</h3>` in `font-mono text-ink-muted/65`) paired with a thin `1px` left vertical guide rule (`border-l border-hairline-strong`) beside concise, factual prose and curated verified stack tags.
  - **Strict Honesty Rule:** Zero fabricated proficiency percentages, experience durations (`"5+ years"`), or unverified frameworks.

### 2.3 Section 3 — Selected Work (`#projects` · Chapter `04` Slot)

Follows the fixed Phase 6 editorial sequence combining **Tamal Sen's Featured Project spotlight** with **Dennis Snellenberg's `/work` category filter pills and editorial row table**:

1. **Section Header Order (Locked):**
   - Numbered section label: `"03 / SELECTED WORK"`
   - Large editorial heading: `"Turning ideas into reality."` (`font-display`, scroll-scrubbed line/word reveal)
   - Short professional introduction explaining engineering methodology across software systems, AI/ML workflows, and interactive 3D architecture.
2. **Featured Project Showcase (Tamal Sen layout alignment):**
   - Full-width `1px` bordered architectural stage featuring `"Featured Project"` label, title, concise summary, verified stack list, primary **View Case Study** CTA, and optional verified repository link on the left; paired with a parallax/masked visual stage on the right (real verified media when supplied, or a clean spatial architecture specimen card — zero fabricated screenshots).
3. **Category Filter Navigation (Dennis Snellenberg `/work` alignment):**
   - Minimal rounded pill buttons (`All`, `Web & 3D`, `AI & ML`, `Systems`) with subtle monospace superscript project counts (`All`, category totals). Active pill uses high-contrast `bg-ink text-canvas`; inactive pills use `border-hairline-strong text-ink-secondary`.
4. **Minimal Editorial Project Listing (Dennis Snellenberg `/work` alignment):**
   - Single-column full-width horizontal list separated by `1px` `border-hairline` rules (zero generic card grids or dashboard boxes).
   - Desktop table header strip (`NO.`, `PROJECT`, `CATEGORY`, `STATUS / LINK`).
   - Each row displays strictly: project number (`01`, `02`, ...), project title, category, explicit verification status (`Published` vs `In Development`), and navigation arrow (`↗` / `→` for published case studies; non-clickable pending state for unpublished items).
   - **Desktop Hover Preview vs Touch Inline Preview:** Fine-pointer desktop viewports display a GSAP `quickTo` cursor-following preview frame on row hover (`disabled` cleanly under `prefers-reduced-motion` and coarse/touch pointers); mobile/touch viewports expose clean inline expandable row previews instead of hover cursors.

### 2.4 Reusable Project Case Study Template (`/projects/[slug]`)

Unpublished projects remain excluded from static generation (`generateStaticParams`) and return `notFound()` in production (`NODE_ENV === "production"`). Published case studies render:

- Breadcrumb back navigation (`← Back to Selected Work` → `/#projects`)
- Large `font-display` project title + status/category metadata strip
- Hero media container (real screenshot/video when verified, or restrained architectural metadata banner when none exists)
- **Previous & Next Published Case Study Navigation.**

### 2.5 Section 4 — My Journey (`#experience` · Chapter `05` Slot)

Follows the fixed editorial order uniting **Brittany Chiang's Experience rail** with **vCard's vertical Education timeline**:

1. **Section Header Order (Locked):**
   - Section label: `"04 / MY JOURNEY"`
   - Editorial heading: `"Every step."` / `"A new milestone."` (`font-display`, scrubbed `MaskedTextReveal`)
   - Short professional introduction detailing software engineering growth, academic computing rigor, and continuous applied ML practice.
2. **Professional Experience Timeline (`#experience-timeline`):**
   - Minimalist vertical spine (`1px` hairline base track overlaid by GSAP ScrollTrigger `scaleY` progress stroke) headed by a clean vector emblem badge (`Experience`).
   - Milestone layout following Brittany Chiang (`grid-cols-1 md:grid-cols-12`): left-column uppercase monospace employment date range + optional verified company logo; right-column designation · company heading (linked when verified URL/certificate exists), concise responsibilities, technical contributions, verified achievements, and subdued tech tags.
   - **Provisional & Production Gate:** Provisional internship entries remain flagged `verified: false` in `src/config/experience.ts`. In production builds (`NODE_ENV === "production"`), unverified provisional entries are hidden so incomplete credentials never appear as verified experience; a quiet verification-pending milestone line is rendered instead without leaking unverified company/date placeholders.
3. **Education Timeline (`#education-timeline`):**
   - Vertical spine headed by an outline academic emblem aligned seamlessly with vCard's vertical milestone dot styling (`ringed 10px` dot illuminating sequentially as the scroll-drawn rail arrives).
   - Renders verified institution (`GLA University, Mathura`) and degree (`B.Tech in Computer Science & Engineering`), conditionally omitting duration, CGPA, and academic achievements whenever unconfigured (`null` / `[]`).
   - Reverse chronological sorting helper applies whenever verified dates exist.

### 2.6 Section 5 — Recognition (`#achievements` · Chapter `06` Slot)

Follows the fixed Phase 8 order uniting an asymmetric **Etchedy / PhotoSwipe Bento hackathon gallery**, a **2-column aspect-preserved certificate gallery**, and an **accessible PhotoSwipe-inspired fullscreen document viewer**:

1. **Section Header Order (Locked):**
   - Section label: `"05 / RECOGNITION"`
   - Editorial heading: `"Beyond the code."`
   - Supporting text: `"Learning, building, competing and growing."`
2. **Hackathons & Achievements Gallery (Bento Grid):**
   - Asymmetric desktop Bento layout (`grid-cols-1 md:grid-cols-12`): one large featured hackathon photograph (`lg:col-span-7` primary focal span) paired cleanly with compact supporting photographs/badges below (`md:col-span-6 lg:col-span-4` / balanced rows).
   - Displays genuine supplied imagery only, event name, organizer, date, personal role/team (`where verified`), verified participation or ranking status (never labeling participation as a win), and clickable lightbox inspection.
3. **Certifications Gallery:**
   - Category filter pills (`All`, `AI / ML`, `Development`, `Internships`, `Hackathons`) — automatically hiding any category whose published item count is `0` (`Internships` hidden until verified records exist).
   - Crisp `2-column` desktop (`grid-cols-1 md:grid-cols-2`) / `1-column` mobile gallery with non-cropped `object-contain` frames preserving each credential's exact aspect ratio (`width` & `height` set explicitly to eliminate layout shift).
   - Displays certificate thumbnail, title, issuing organization, issue date, optional credential verification URL (`noopener noreferrer`), and fullscreen/PDF actions.
4. **Fullscreen Interactive Document Viewer (`RecognitionViewer.tsx`):**
   - Built natively using existing React + GSAP + accessibility primitives (zero paid libraries or heavy new dependencies): interactive zoom (`1×`–`2.5×`, pan/drag/double-click/wheel zoom buttons), previous/next navigation, keyboard (`Escape`, `ArrowLeft`, `ArrowRight`, `+`/`-`), touch horizontal swipe gestures, focus restoration on close, and direct **Open Original PDF** / **Download PDF** actions whenever an actual `.pdf` file backs the credential.

---

### 2.7 Section 6 — Coding Journey (Phase 9)

The seventh chapter, `#coding`, follows Recognition. Its label is **06 / CODING JOURNEY** and its heading is **Consistency builds mastery.**

- The GitHub profile supplies the week-column calendar, green intensity scale, activity totals and bordered repository links. Weekday rows and month labels retain their alignment inside a horizontally scrollable mobile calendar. [GitHub profile](https://github.com/devansh-g10)
- The LeetCode composition uses a segmented ring with the solved total at its center, followed by difficulty counts, contest results and earned badge names. The public profile HTML returned 403 during inspection. Its first-party profile query verified the dated local statistics. [LeetCode profile](https://leetcode.com/u/Devansh_Maheshwari13/)
- The transition inherits the existing camera, GSAP chapter perspective and Lenis scroll controller. A small label parallax, sequential calendar reveal, animated counters, ring and badges reverse on upward scroll. Reduced motion presents the final values. The cinematic reference returned no readable content during this inspection, so motion follows the recorded design baseline above. [Cinematic reference](https://www.dungyov.com/)

## 3. Shared Typography & Design Tokens

Existing Phase 1–4 tokens defined in [src/app/globals.css](file:///d:/portfolio/src/app/globals.css) and [src/config/scene.ts](file:///d:/portfolio/src/config/scene.ts) remain the single source of truth:

- **Display Font (`font-display`):** `Unbounded` (`--font-unbounded`)
- **Body Font (`font-sans`):** `Space Grotesk` (`--font-space-grotesk`)
- **Mono / Telemetry Font (`font-mono`):** `JetBrains Mono` (`--font-jetbrains-mono`)
- **UI Tokens:** `bg-canvas`, `bg-surface`, `text-ink`, `text-ink-secondary`, `text-ink-muted`, `border-hairline`, `border-hairline-strong`, `bg-signal`, `text-signal`
- **3D Scene Tokens (`SCENE_THEMES`):**
  - **Dark Mode:** `#08080a` canvas background, `#0a0b0f` exponential fog (`0.031`), `#e2ebff` key light (`1.45`), `#6d8cb8` rim light (`0.85`).
  - **Light Mode:** `#eceae3` canvas background, `#e6e3db` exponential fog (`0.026`), `#fffaf2` key light (`1.2`), `#8b98ae` rim light (`0.65`).
- **Container Scale:** Max width `1440px` (`max-w-[1440px]`), horizontal gutters `px-5 sm:px-8 lg:px-12`.

---

## 4. Permitted Animations, 3D Sync & Accessibility

Within the locked layout compositions, Phase 5 uses subtle, reversible cinematic motion wired into the existing GSAP `ScrollTrigger` + Lenis + R3F pipeline:

1. **Section Transitions:**
   - Smooth depth fade/recession of `#zenith` (Hero) into `#about` (`ChapterSection` + scrubbed `MaskedTextReveal`), and `#about` into `#skills` without duplicate `Lenis` loops or competing scroll listeners.
   - Bidirectional ScrollTrigger playback (`play none none reverse` or `scrub: true`) across forward, reverse, and rapid navigation.
2. **About Me Motion:**
   - Scroll-driven word/line mask reveal on `"Building software."` / `"Engineering intelligence."`.
   - Scrubbed hairline expansion (`scaleX: 0 -> 1`) and subtle orbital meridian rotation synced to scroll progress across `#about`.
   - Cinematic `clip-path` wipe + subtle vertical `ScrollParallax` on the right column frame (and portrait image when supplied).
3. **Technical Expertise Motion:**
   - Staggered reversible grid cell entrance (`ScrollReveal` / `gsap.context`), subtle SVG stroke-draw highlight on enter, refined cell border/icon/highlight hover transitions, and subtle pointer spotlight hairline trace on desktop.
4. **Background Lighting & Camera Continuity:**
   - `PORTFOLIO_CHAPTERS` waypoints (`about` at `0.2`, `skills` at `0.4`) drive continuous Three.js camera framing (`CameraRig`) and environmental fog/key/rim/glow modulation (`SpaceScene` reading `scrollEnvironmentState`).
5. **Accessibility & Mobile Discipline:**
   - `prefers-reduced-motion` bypasses continuous transforms and reveals content cleanly with zero opacity stalls.
   - Mobile (`useCompactViewport`) softens vertical travel amplitudes and disables pointer-only micro-effects while preserving crisp typography and legible contrast in both themes.
