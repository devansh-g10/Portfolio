# Changelog

All notable changes to **The AI Odyssey** portfolio are documented in this file.

## Phase 9 — Coding Journey

- Added the Coding Journey chapter after Recognition with reversible contribution, solved-count, chart and badge animations.
- Added public GitHub repository statistics and an optional server-authenticated contribution calendar with separate caches and failure states.
- Recorded LeetCode difficulty counts, contest attendance, rating and badges from the account's public profile query on 2026-12-04.

## [Phase 8] — Recognition, Hackathon Bento Gallery, Certifications & Document Viewer

### Added
- `src/config/recognition.ts` — Typed `RECOGNITION_SECTION_CONFIG`, `HACKATHON_GALLERY_ITEMS`, `CERTIFICATION_ITEMS`, and automatic empty-category/unpublished filtering helpers (`getPublishedHackathons`, `getPublishedCertifications`, `getAvailableCertificationCategories`) backed by real local assets in `public/assets/certificates/` and `public/assets/hackathons/`.
- `public/assets/certificates/thumbs/*.png` — Aspect-preserved lossless page-1 PNG thumbnails rasterized via PyMuPDF (`1743×1347`) from the 4 uploaded DeepLearning.AI / Stanford Online Coursera PDFs while retaining the original `.pdf` files for direct opening and download.
- `src/components/sections/RecognitionSection.tsx` — Reference-driven Recognition section (`#achievements`) rendered in exact sequence (`05 / RECOGNITION`, `"Beyond the code."`, `"Learning, building, competing and growing."`, asymmetric Hackathon Bento gallery led by the `HackIndia 13th Protocol` featured ceremony photograph, dynamic 2-column desktop / 1-column mobile Certifications gallery with preserved natural aspect ratios and non-cropped `object-contain` frames, plus preserved `<SocialLinks />` and **Return to Zenith** controls).
- `src/components/recognition/RecognitionViewer.tsx` — Accessible fullscreen document lightbox rendered via `createPortal(..., document.body)` supporting `1×`–`2.5×` zoom, drag-to-pan, double-click zoom toggle, previous/next navigation, keyboard shortcuts (`Escape`, `ArrowLeft`, `ArrowRight`, `+`/`-`), touch swipe gestures, focus restoration on close, Coursera verification links, and direct **Open PDF** / **Download PDF** actions.

### Changed
- `docs/DESIGN_REFERENCE.md` — Recorded `https://etchedy.com/library/bento-lightbox-gallery/` and `https://photoswipe.com/` inspections alongside the `https://gokulportfolio.tech/` inaccessibility (`ERR_CONNECTION_REFUSED`) fallback decision and Phase 8 layout/viewer rules.
- `src/config/chapters.ts` & `src/app/page.tsx` — Updated Chapter `06` (`achievements`) metadata (`05 / Recognition`, `"Beyond the code."`) and mounted `<RecognitionSection />` as the closing horizon chapter on `/`.

### Verified
- `npm run lint` (`eslint`) passed (`0` errors, `0` warnings).
- `npm run typecheck` (`tsc --noEmit`) passed (`0` errors).
- `npm run build` (`next build`) passed (`/` statically prerendered alongside `/_not-found` and `/projects/the-ai-odyssey`).
- Headless Chrome CDP verification (`next start -p 3096`):
  - **Assets & Category Hiding:** Confirmed genuine PDF HTTP `200` delivery (`coursera-machine-learning-specialization.pdf`, `358,958` bytes), Hackathon JPG HTTP `200`, `5` Hackathon Bento tiles, `16` rendered images with `0` broken images (`brokenImgs: 0`), `2-column` desktop grid (`allCount: 11`), empty `Internships` filter omitted (`["All 11", "AI / ML 5", "Development 2", "Hackathons 4"]`), and live category filter counts (`AI / ML: 5`, `Development: 2`, `Hackathons: 4`, `All: 11`).
  - **Fullscreen Document Viewer:** Verified full-viewport portal mounting above `<ChapterSection>`, zoom increment (`100%` → `150%`), Next button slide advance, and `Escape` closure returning focus to trigger button.
  - **Themes, Responsiveness & Reduced Motion:** Verified Light mode (`rgb(236, 234, 227)`), reverse scrolling (`experienceOpacity: "1"`), zero overflow across desktop (`1425/1440`), tablet (`753/768`), and single-column mobile (`375/375`), `prefers-reduced-motion: reduce` (`bentoOpacities` & `certOpacities` all `"1"`), and `CONSOLE_OR_PAGE_ERRORS: []`.

## [Phase 7] — Experience & Education Vertical Timelines (`04 / MY JOURNEY`)

### Added
- `src/config/experience.ts` — Typed `EXPERIENCE_ENTRIES` and `JOURNEY_SECTION_CONFIG` covering provisional internship records (`ShadowFox — Data Science Intern`, `Python Development Intern`) with strict production gating (`verified: false`) and reverse chronological sorting support (`sortOrder`), ensuring unverified dates, company names, logos, responsibilities, achievements, and certificates are withheld from production display.
- `src/config/education.ts` — Typed `EDUCATION_ENTRIES` storing verified `GLA University, Mathura` (`B.Tech in Computer Science & Engineering`) while omitting optional unverified fields (`duration`, `cgpa`, `achievements`) cleanly when `null` or empty.
- `src/components/sections/JourneySection.tsx` — Reference-driven Journey section (`#experience`) built in locked order (`04 / MY JOURNEY`, `"Every step. A new milestone."`, introduction, Professional Experience timeline inspired by Brittany Chiang, and Education timeline aligned with codewithsadee's vCard spine & nodes) featuring scroll-drawn `scaleY` vertical tracks, reversible milestone & node activations, conditional logo reveal with `onError` guard, `ScrollParallax`, and desktop depth continuity transitions.

### Changed
- `docs/DESIGN_REFERENCE.md` — Recorded `https://brittanychiang.com/#experience` and `https://codewithsadee.github.io/vcard-personal-portfolio/` desktop/mobile observations alongside Phase 7 provisional-data and timeline specifications.
- `src/config/chapters.ts` — Updated Chapter `05` (`experience`) eyebrow/title metadata (`04 / My Journey`) and refined lighting/fog modulation multipliers cleanly across Projects → Experience → Achievements.
- `src/components/chapters/ChapterMarkers.tsx` & `src/app/page.tsx` — Mounted `<JourneySection />` between `<ProjectsSection />` and `<ChapterMarkers />`, scoping `ChapterMarkers` to the remaining Chapter `06` (`Achievements`) marker.

### Verified
- `npm run lint` (`eslint`) passed (`0` errors, `0` warnings).
- `npm run typecheck` (`tsc --noEmit`) passed (`0` errors).
- `npm run build` (`next build`) passed (`/` statically prerendered alongside `/_not-found` and `/projects/the-ai-odyssey`).
- Headless Chrome CDP verification (`next start -p 3097`):
  - **Missing-Data & Production Gate:** Verified `#experience` displays `04 / MY JOURNEY`, `"Every step. A new milestone."`, `GLA University, Mathura`, and `B.Tech in Computer Science & Engineering` cleanly at `opacity: 1` while withholding unverified `ShadowFox` / provisional credentials and omitting unconfigured `CGPA` / duration fields (`exposesProvisionalShadowFox: false`, `exposesFakeCGPA: false`).
  - **Timeline Animations & Bidirectional Scroll:** Confirmed progressive `scaleY` spine drawing (`matrix(1, 0, 0, 0.9165, 0, 0)` during mid-scroll → `1`), milestone opacity `1`, reversible fast/reverse scrolling from `#achievements` back to `#experience` and `#projects` (`opacity: 1`), and `prefers-reduced-motion: reduce` (`stageOpacity: "1"`, `milestoneOpacities: ["1", "1"]`).
  - **Themes & Viewports:** Verified Dark & Light (`rgb(236, 234, 227)`) themes plus zero horizontal overflow on desktop (`1440×900`, `scrollWidth: 1425`), tablet (`768×1024`, `scrollWidth: 753`), and mobile (`375×812`, `scrollWidth: 375`), with `CONSOLE_OR_PAGE_ERRORS: []`.

## [Phase 6] — Selected Work Archive, Featured Showcase & Case Study Routes

### Added
- `src/config/projects.ts` — Typed project configuration registry (`PROJECT_CATALOG`, `SELECTED_WORK_SECTION_CONFIG`) supporting categories (`Web & 3D`, `AI & ML`, `Systems`), publication gating (`caseStudyPublished`), provisional status tracking for the 6 initial candidates (`CrowdSense`, `Border-AI`, `Seva Setu`, `Smart Attendance System`, `Lunch Pulse`, `Jarvis AI Assistant` flagged `in-development` without fabricated URLs, benchmarks, datasets, or screenshots), and verified metadata for the published `The AI Odyssey` showcase.
- `src/hooks/useFinePointer.ts` — Hydration-safe `useSyncExternalStore` detector for `(hover: hover) and (pointer: fine)` to isolate cursor-following previews strictly to fine-pointer desktop hardware.
- `src/components/sections/ProjectsSection.tsx` — Reference-driven Selected Work section (`#projects`) rendered in locked order (`03 / SELECTED WORK`, `"Turning ideas into reality."`, introduction, Tamal Sen-inspired Featured Project stage, Dennis Snellenberg pill category filters with superscript totals, tabular hairline project listing with desktop `gsap.quickTo` cursor preview and touch-device inline expandable drawers).
- `src/components/projects/ProjectCaseStudy.tsx` & `src/app/projects/[slug]/page.tsx` — Reusable editorial case study template covering title, verified metadata, hero media/architectural specification, problem statement, proposed solution, technical contributions, stack breakdown, system architecture, implementation details, verified results & honest limitations, repository links, and adjacent published case study navigation (`generateStaticParams` + production `notFound()` gate for unpublished slugs).

### Changed
- `docs/DESIGN_REFERENCE.md` — Recorded `https://dennissnellenberg.com/work` and `https://tamalsen.dev/` Featured Project inspection details, touch inline preview policy, and route hiding specs.
- `src/components/chapters/ChapterMarkers.tsx` & `src/app/page.tsx` — Mounted `<ProjectsSection />` on `/` cleanly and scoped remaining placeholder markers to Chapters `05–06` (`Experience`, `Achievements`).
- `src/components/layout/Navbar.tsx`, `src/components/hero/ScrollProgressRail.tsx`, & `src/providers/SmoothScrollProvider.tsx` — Enabled App Router multi-page waypoint navigation (`/#projects`, `/#about`, etc.) across `/projects/[slug]`, highlighted `04 PROJECTS` on case study routes, hid `ScrollProgressRail` off `/` cleanly, and refreshed Lenis + GSAP ScrollTrigger on route and browser back transitions.

### Verified
- `npm run lint` (`eslint`) passed (`0` errors, `0` warnings).
- `npm run typecheck` (`tsc --noEmit`) passed (`0` errors).
- `npm run build` (`next build`) passed (`/` statically prerendered alongside `/_not-found` and static published case study `/projects/the-ai-odyssey`).
- Headless Chrome CDP validation (`next start -p 3098`):
  - **Production Unpublished Route Guard:** Confirmed `/projects/crowdsense` returns streamed Next.js 404 fallback (`NEXT_HTTP_ERROR_FALLBACK;404`) with zero leaked case study content (`crowdsenseContainsNotFound: true`, `crowdsenseContainsCaseStudy: false`), while `/projects/the-ai-odyssey` renders cleanly. *(Note: under `cacheComponents: true` Partial Prerendering, dynamic unknown/unpublished segments stream the 404 boundary after an initial `200` shell header).*
  - **Filters, Previews & Bidirectional Routing (`1440×900` & `375×812`):** Verified all filter tabs (`All: 7`, `Web & 3D: 1`, `AI & ML: 4`, `Systems: 2`), reversible scroll from `#experience` back to `#projects`, `/projects/the-ai-odyssey` case study navigation + `GitHub` external link + browser `history.back()` to Light-theme `/`, touch expandable inline drawer (`touchDrawerExpanded: true`), `0` horizontal overflow (`scrollWidth: 1425` desktop, `375` mobile), `prefers-reduced-motion: reduce` (`rowOpacities` all `"1"`), and `CONSOLE_OR_PAGE_ERRORS: []`.

## [Phase 5] — Reference-Driven About Me & Technical Expertise Sections

### Added
- `docs/DESIGN_REFERENCE.md` — Reference inspection record and visual specification locking layout structure, typography scale, shared tokens, authenticity rules, and permitted animations across `https://www.dungyov.com/`, `https://dennissnellenberg.com/about`, and `https://tamalsen.dev/`.
- `src/config/expertise.ts` — Typed `TECHNICAL_EXPERTISE_CONFIG` defining the 4 approved categories (`01. Software Engineering`, `02. Artificial Intelligence & Machine Learning`, `03. Full-Stack Development`, `04. Developer Tools`) with verified summaries and stack focus items (zero fabricated metrics or percentages).
- `src/components/sections/AboutSection.tsx` — Reference-driven About Me section (`#about`) featuring `02 / About Me` label, word-and-line scrubbed `"Building software. Engineering intelligence."` display headline, horizontal hairline divider intersected by a scroll-rotated orbital meridian control, asymmetric two-column desktop composition (single-column on mobile), conditional verified portrait frame (`PERSONAL_PROFILE.portrait.src`) with `clip-path` wipe + `ScrollParallax`, conditional verified education block (`PERSONAL_PROFILE.about.education.entries`), and an uncluttered hairline engineering index fallback when no portrait asset is supplied.
- `src/components/sections/ExpertiseSection.tsx` — Reference-driven Technical Expertise section (`#skills`) inspired by Tamal Sen's *My Expertise* composition and adapted into a balanced `2×2` bordered grid (`1px` shared interior dividers on desktop, single-column stacked on mobile), animated vector stroke icons, highlighted heading bars, subtle `<h3>` / `</h3>` structural markers with left vertical rules, hover transitions, and desktop exit depth transition.

### Changed
- `src/config/profile.ts` — Extended `PERSONAL_PROFILE` with typed `about` narrative fields, verified `focusAreas`, and optional `education.entries` (`[]` by default so no unverified academic claims are displayed).
- `src/config/chapters.ts` — Synced `about` and `skills` chapter metadata (`02 / About Me`, `03 / Technical Expertise`) and refined environmental lighting/fog multipliers across `#zenith` → `#about` → `#skills`.
- `src/components/chapters/ChapterMarkers.tsx` — Scoped placeholder chapter markers to Chapters `04–06` (`PORTFOLIO_CHAPTERS.slice(3)` for Projects, Experience, and Achievements) while preserving chapter indices (`3, 4, 5`).
- `src/app/page.tsx` — Composed `<AboutSection />` and `<ExpertiseSection />` cleanly between `<HeroOverlay />` and `<ChapterMarkers />`.

### Verified
- `npm run lint` (`eslint`) passed (`0` errors, `0` warnings).
- `npm run typecheck` (`tsc --noEmit`) passed (`0` errors).
- `npm run build` (`next build`) passed (`/` and `/_not-found` statically prerendered).
- Headless Chrome CDP verification against `next start -p 3099`:
  - `1440×900` Desktop Dark & Light (`rgb(236, 234, 227)` background): verified **Skip Intro**, Hero CTAs/links intact, Navbar `02 About` scroll navigation (`ABOUT_DESKTOP`: 2-column desktop layout, `0` rendered `<img>` tags without verified photo), and full `2×2` Technical Expertise grid fitting cleanly above the bottom-right `ScrollProgressRail` (`top: 239`, `height: 290/269`, cells `01`–`04` at `opacity: 1`).
  - Bidirectional Scroll & Reduced Motion: verified scrolling forward to `#projects` and reversing back to `#about` and `#zenith` restores full visibility (`aboutOpacityAfterReverse: "1"`, `heroOpacityAfterReverse: "1"`), and `prefers-reduced-motion: reduce` settles preloader, `#about`, and all 4 expertise cells at `opacity: 1`.
  - `375×812` Mobile: verified single-column stacking for both About Me and Technical Expertise with `0` horizontal overflow (`scrollWidth: 375`, `innerWidth: 375`) and `CONSOLE_OR_PAGE_ERRORS: []`.

## [Phase 4] — Hero Identity, Typography Choreography & Interactive Navigation

### Added
- `src/config/profile.ts` — Centralized typed configuration (`PERSONAL_PROFILE`) for identity, role, introduction copy, verified developer profiles (`GitHub`, `LinkedIn`, `LeetCode`), optional portrait path, optional resume PDF path, and optional availability display flag.
- `src/hooks/useResumeAvailability.ts` — Client-side `HEAD` verification hook ensuring the **Download Resume** CTA activates only when a real PDF asset exists.
- `src/components/ui/MagneticButton.tsx` — Reusable `gsap.quickTo` magnetic pill/ghost CTA supporting mouse-only pointer attraction, disabled fallback styling, and `prefers-reduced-motion` / compact-viewport bypass.
- `src/components/hero/SocialLinks.tsx` — Accessible GitHub, LinkedIn, and LeetCode profile links with animated hairline underlines.
- `src/components/hero/HeroPortrait.tsx` — Optional portrait component with cinematic scroll parallax and automatic fallback to a typography-first layout when no image path is configured or on image error.

### Changed
- `src/components/hero/HeroOverlay.tsx` — Implemented full-screen editorial hero composition with accessible `aria-label` + character-by-character display name spans (`data-hero-char`), word-masked introduction spans (`data-hero-word`), interactive CTAs (**Explore Projects**, **Download Resume**, **Get in Touch**), verified social links, and layered scroll-controlled exit transforms into `#about`.
- `src/components/intro/IntroOrchestrator.tsx` — Integrated character, word, CTA, social, and optional portrait reveals into the existing centralized Phase 2 GSAP timeline and `Skip Intro` handoff with `clearProps` cleanup.
- `src/components/layout/Navbar.tsx` — Added animated active/hover underlines on spatial navigation links, `Escape` keyboard close with focus restoration in the mobile drawer, and drawer social links.
- `src/components/chapters/ChapterMarkers.tsx` — Surfaced verified `SocialLinks` alongside **Return to Zenith** in the `#achievements` horizon section for **Get in Touch** navigation.
- `src/config/site.ts` & `src/config/chapters.ts` — Synced `SITE_IDENTITY` and Zenith chapter copy from `PERSONAL_PROFILE`.

### Verified
- `npm run lint` (`eslint`) passed (`0` errors, `0` warnings).
- `npm run typecheck` (`tsc --noEmit`) passed (`0` errors).
- `npm run build` (`next build`) passed (`/` and `/_not-found` statically prerendered).
- Headless Chrome CDP validation (`next start --port 3000`): verified initial intro playback, **Skip Intro** in light mode, magnetic CTA transform (`matrix(1, 0, 0, 1, 7, -3.08)`), **Explore Projects** (`scrollY: 2556`) and **Get in Touch** (`scrollY: 4140`) navigation, missing portrait (`portraitImages: 0`) and missing resume (`disabled`, `aria-disabled="true"`) fallbacks, verified `GitHub`/`LinkedIn`/`LeetCode` external links, `Escape` key drawer close with focus return, `1440×900` / `768×1024` / `375×812` responsiveness (`0` horizontal overflow), `prefers-reduced-motion: reduce`, and `CONSOLE_ERRORS: []`.

## [Phase 3] — Reusable Scroll-Driven Cinematic Animation Engine

### Added
- `src/config/chapters.ts` — 6-chapter `PORTFOLIO_CHAPTERS` waypoint and environmental lighting/fog profile registry with zero-allocation `sampleChapterStateInto()`.
- `src/hooks/useCompactViewport.ts`, `src/hooks/useScrollReveal.ts`, `src/hooks/useScrollParallax.ts` — Reusable `gsap.context()` scroll reveal and parallax hooks.
- `src/components/animation/ChapterSection.tsx`, `MaskedTextReveal.tsx`, `ScrollReveal.tsx`, `ScrollParallax.tsx` — Reusable animation primitives.
- `src/components/chapters/ChapterMarkers.tsx` & `src/components/hero/ScrollProgressRail.tsx` — Temporary chapter markers (`About`, `Skills`, `Projects`, `Experience`, `Achievements`) and persistent chapter/depth progress rail.

### Changed
- Upgraded `CameraRig.tsx`, `SpaceScene.tsx`, `AtmosphericGlow.tsx`, `InstancedDustField.tsx`, `SmoothScrollProvider.tsx`, `scrollStore.ts`, `Navbar.tsx`, and `HeroOverlay.tsx` for multi-chapter spline interpolation and unified Lenis + ScrollTrigger navigation.

## [Phase 2] — Cinematic Loading & Hyperspace Entry Sequence

### Added
- `src/config/intro.ts`, `src/lib/intro/introStore.ts`, `src/lib/intro/assetLoader.ts`, `src/lib/webgl/monogramGeometry.ts`.
- `src/components/intro/PreloaderOverlay.tsx`, `src/components/intro/IntroOrchestrator.tsx`, `src/components/webgl/MonogramParticles.tsx`, `src/components/webgl/HyperspaceStreaks.tsx`.
- Pre-paint `data-intro` boot script in `src/app/layout.tsx` and session replay prevention via `sessionStorage`.

## [Phase 1] — Persistent 3D Space Core & Theme Architecture

### Added
- Next.js 16 App Router + TypeScript + Tailwind CSS v4 project initialization with self-hosted variable fonts (`Unbounded`, `Space Grotesk`, `JetBrains Mono`).
- Persistent layout-level WebGL canvas (`CanvasHost`, `PersistentCanvas`, `SpaceScene`, `ProceduralStars`, `InstancedDustField`, `AtmosphericGlow`, `CameraRig`, `SceneExtensionAnchor`, `WebGLFallback`).
- Synchronized Dark and Light themes (`ThemeProvider`, `ThemeToggle`, `globals.css`, `SCENE_THEMES`), `useReducedMotion`, `useWebGLSupport`, `useScenePerformance`, and Lenis + GSAP ScrollTrigger foundation.
