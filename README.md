<div align="center">

# The AI Odyssey

**Interactive WebGL Portfolio & Spatial Narrative Engine for Devansh Maheshwari**

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x_Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r187-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Phases](https://img.shields.io/badge/Implementation-Phases_1--9_Complete-355078?style=flat-square)](#development-roadmap)

</div>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Status](#project-status)
- [Live Demo](#live-demo)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Repository Structure](#repository-structure)
- [Technical Implementation](#technical-implementation)
- [Getting Started](#getting-started)
- [Performance Optimization](#performance-optimization)
- [Accessibility and Responsiveness](#accessibility-and-responsiveness)
- [Testing and Code Quality](#testing-and-code-quality)
- [Development Roadmap](#development-roadmap)
- [Known Limitations](#known-limitations)
- [Contributing](#contributing)
- [License and Asset Attribution](#license-and-asset-attribution)
- [Author and Contact](#author-and-contact)

---

## Project Overview

**The AI Odyssey** is the personal portfolio and real-time 3D web platform of **Devansh Maheshwari** (Software Engineer & ML Developer). Rather than relying on static cards or simulated CSS 3D transforms, the application pairs a persistent React Three Fiber WebGL scene with a centralized GSAP ScrollTrigger and Lenis choreography layer.

### Objectives & Engineering Goals

- **Persistent Spatial Canvas:** Maintain a single root-mounted WebGL context across the user journey, preventing GPU context re-initialization and keeping scene extensions decoupled from UI components.
- **Deterministic Entry Choreography:** Replace synthetic timers with real milestone-driven initialization tracking (`DOM`, `document.fonts`, `THREE.DefaultLoadingManager`, and `gl.compile`) synchronized with GPU particle formation and a hyperspace camera dive.
- **Reusable Scroll Engine:** Separate frame-accurate mutable animation state from React state reconciliation, enabling 60+ fps camera spline travel, environmental lighting modulation, and scrubbed DOM typography without re-render bottlenecks.
- **Progressive Enhancement & Accessibility:** Treat `prefers-reduced-motion`, hardware capability tiers, WebGL context loss, and narrow mobile viewports as first-class constraints.

---

## Project Status

The repository is actively developed in structured phases. **Phases 1 through 8** are implemented and verified, completing all six primary spatial sections of **The AI Odyssey**; optional future additions include 3D robot/model centerpiece integration inside `SceneExtensionAnchor` and an automated unit/E2E runner.

| Area | Status | Details |
| :--- | :--- | :--- |
| Persistent WebGL Space Environment (Phase 1) | Completed | Custom GLSL starfield, instanced metallic dust field, volumetric FBM glow, exponential fog, and `SceneExtensionAnchor` mount point |
| Dual Theme System (Phase 1) | Completed | Dark (`#08080a`) and Light (`#eceae3`) CSS design tokens synchronized with smoothed Three.js lighting, fog, and shader uniforms |
| Cinematic Preloader & Entry Sequence (Phase 2) | Completed | Real `0%`–`100%` loader, GPU particle `"DM"` monogram, hyperspace star streaks, `Skip Intro`, and `sessionStorage` replay guard |
| Reusable Scroll Animation Engine (Phase 3) | Completed | 6-chapter `CatmullRomCurve3` camera rig, environmental modulation, reusable GSAP hooks/components, and persistent progress rail |
| Professional Hero & Navigation (Phase 4) | Completed | Centralized `PERSONAL_PROFILE` config, character/word-masked typography choreography, magnetic CTAs, verified social links, optional portrait & resume PDF fallbacks, and accessible keyboard navigation |
| Design Spec, About Me & Technical Expertise (Phase 5) | Completed | Reference-driven `docs/DESIGN_REFERENCE.md`, asymmetric About Me composition (`#about`), and `2×2` bordered Technical Expertise matrix (`#skills`) with scroll-synchronized depth/lighting transitions |
| Selected Work, Filtering & Case Studies (Phase 6) | Completed | Reference-locked `#projects` showcase (`Featured Project`, pill filters, editorial row list with fine-pointer cursor preview & touch inline drawer), reusable `/projects/[slug]` case study template, and multi-route navigation sync |
| Journey: Experience & Education Timelines (Phase 7) | Completed | Reference-driven `04 / MY JOURNEY` timelines (`JourneySection.tsx`) pairing scroll-drawn `1px` vertical spines, sequential milestone activations, verified `GLA University, Mathura` education, and strict production withholding of provisional internship records |
| Recognition: Hackathons & Certificates (Phase 8) | Completed | Editorial Hackathon Bento gallery, non-cropped `2-column` filterable Certifications showcase (empty categories omitted), and accessible fullscreen zoom/swipe/PDF viewer (`RecognitionViewer.tsx`) |
| Coding Journey (Phase 9) | Implemented | Public GitHub contribution calendar, repository activity and dated LeetCode statistics |
| Centerpiece 3D Robot / Interactive Models | Planned | Architectural mount point (`SceneExtensionAnchor`) prepared; no 3D character or GLTF model implemented yet |
| Automated Unit & E2E Test Runner | Not Configured | Static checks (`eslint`, `tsc`, `next build`) configured; no Jest/Vitest/Playwright runner in `package.json` |

---

## Live Demo

- **Deployment URL:** *Not yet deployed to a public hosting environment.*
- **Local Production Preview:** Build and serve the production bundle locally with:

```bash
npm run build && npm run start
```

> Screenshots and video/GIF previews are not yet committed to the repository and will be linked here alongside the first public deployment.

---

## Key Features

### Real-Time 3D WebGL Environment
- **Procedural Spectral Starfield ([`ProceduralStars.tsx`](src/components/webgl/ProceduralStars.tsx)):** Renders multi-depth stars in a single draw call using custom GLSL vertex/fragment shaders, deterministic seeded distribution, distance attenuation, per-star twinkle, and subtle scroll/pointer parallax.
- **Instanced Orbital Dust Field ([`InstancedDustField.tsx`](src/components/webgl/InstancedDustField.tsx)):** Uses `THREE.InstancedMesh` octahedrons in a single draw call with pre-allocated scratch transforms and chapter-driven axial yaw.
- **Volumetric Atmospheric Halo ([`AtmosphericGlow.tsx`](src/components/webgl/AtmosphericGlow.tsx)):** Custom GLSL 4-octave FBM shader with smooth UV boundary falloff and chapter-modulated scale/opacity.

### Cinematic Preloader & Hyperspace Entry
- **Real Asset-Loading Progress ([`assetLoader.ts`](src/lib/intro/assetLoader.ts)):** Tracks actual `document.readyState`, `THREE.DefaultLoadingManager` callbacks, `document.fonts.ready`, and WebGL shader compilation (`gl.compile`) from `0%` to `100%`.
- **GPU Particle `"DM"` Monogram ([`MonogramParticles.tsx`](src/components/webgl/MonogramParticles.tsx), [`monogramGeometry.ts`](src/lib/webgl/monogramGeometry.ts)):** Converges scattered 3D cosmic particles along tangential spiral paths into a parametric `"DM"` monogram and outer meridian ring before dispersing radially during hyperspace.
- **Hyperspace Starfield Warp ([`HyperspaceStreaks.tsx`](src/components/webgl/HyperspaceStreaks.tsx)):** Single-draw-call `THREE.LineSegments` streak tunnel synchronized with an animated camera dive (`z: 23.5 → 10.6`, `fov: 58° → 46°`) and staggered hero/navbar reveals via a centralized GSAP timeline ([`IntroOrchestrator.tsx`](src/components/intro/IntroOrchestrator.tsx)).
- **Session Persistence & Skip Control:** Supports an immediate **Skip Intro** action that unlocks scrolling on transition, and prevents replaying the intro within the same browser session via `sessionStorage`.

### Scroll Choreography & Camera Engine
- **Authoritative Camera Waypoint Rig ([`CameraRig.tsx`](src/components/webgl/CameraRig.tsx), [`chapters.ts`](src/config/chapters.ts)):** Smoothly interpolates `THREE.CatmullRomCurve3` position and look-at splines, field of view, banking roll, and cursor parallax across six configured spatial chapters (`Zenith`, `About`, `Skills`, `Projects`, `Experience`, `Achievements`).
- **Reusable DOM Animation Primitives:** Provides [`MaskedTextReveal.tsx`](src/components/animation/MaskedTextReveal.tsx), [`ScrollReveal.tsx`](src/components/animation/ScrollReveal.tsx), [`ScrollParallax.tsx`](src/components/animation/ScrollParallax.tsx), and [`ChapterSection.tsx`](src/components/animation/ChapterSection.tsx) backed by scoped `gsap.context()` hooks.
- **Dynamic Theme Synchronization:** Switching between dark and light modes via [`ThemeToggle.tsx`](src/components/layout/ThemeToggle.tsx) smoothly lerps WebGL background, `fogExp2`, directional lights, star blending modes (`AdditiveBlending` vs `NormalBlending`), and shader uniforms.

### Phase 4 Hero Identity & Interactive Navigation
- **Centralized Profile Config ([`profile.ts`](src/config/profile.ts)):** Typed configuration for identity, role, introduction statement, verified social links, optional portrait path, optional resume PDF path, and gated availability badge.
- **Advanced Typography Choreography ([`HeroOverlay.tsx`](src/components/hero/HeroOverlay.tsx), [`IntroOrchestrator.tsx`](src/components/intro/IntroOrchestrator.tsx)):** Integrates character-by-character display name reveals (`data-hero-char`) and word-masked introduction reveals (`data-hero-word`) directly into the Phase 2 entry timeline, paired with multi-speed scrubbed exit transforms into `#about`.
- **Magnetic CTAs & Safe Asset Fallbacks ([`MagneticButton.tsx`](src/components/ui/MagneticButton.tsx), [`useResumeAvailability.ts`](src/hooks/useResumeAvailability.ts), [`HeroPortrait.tsx`](src/components/hero/HeroPortrait.tsx)):** Mouse-attracted **Explore Projects**, **Download Resume**, and **Get in Touch** controls; resume download activates only when a real PDF exists (`HEAD`-verified), and missing portrait assets collapse cleanly to a typography-first layout.
- **Accessible Navigation & Developer Profiles ([`Navbar.tsx`](src/components/layout/Navbar.tsx), [`SocialLinks.tsx`](src/components/hero/SocialLinks.tsx)):** Animated active/hover underlines on spatial navigation links, `Escape` key drawer dismissal with focus restoration, and verified GitHub, LinkedIn, and LeetCode links with animated underlines.

### Phase 5 Reference-Driven About Me & Technical Expertise
- **Design Specification ([`docs/DESIGN_REFERENCE.md`](docs/DESIGN_REFERENCE.md)):** Captures approved layout proportions, typography scale, design tokens, authenticity guardrails, and permitted motion inspected across `dungyov.com`, `dennissnellenberg.com/about`, `dennissnellenberg.com/work`, and `tamalsen.dev`.
- **About Me Section ([`AboutSection.tsx`](src/components/sections/AboutSection.tsx)):** Features the `02 / About Me` eyebrow, word-and-line scrubbed `"Building software. Engineering intelligence."` headline, full-width hairline divider intersected by a scroll-rotated orbital meridian control linking to `#skills`, two-column desktop (single-column mobile) editorial narrative, optional verified portrait frame with `clip-path` wipe + `ScrollParallax`, optional verified education block, and a clean hairline engineering index when no portrait asset is configured.
- **Technical Expertise Grid ([`ExpertiseSection.tsx`](src/components/sections/ExpertiseSection.tsx), [`expertise.ts`](src/config/expertise.ts)):** Renders a single `1px` bordered `2×2` desktop (`1×4` mobile) grid for `01. Software Engineering`, `02. Artificial Intelligence & Machine Learning`, `03. Full-Stack Development`, and `04. Developer Tools` featuring SVG stroke-draw icons, accented category headers, `<h3>` / `</h3>` editorial guide framing, hover highlights, and reversible GSAP ScrollTrigger transitions.

### Phase 6 Selected Work Archive & Editorial Case Studies
- **Structured Project Registry ([`projects.ts`](src/config/projects.ts)):** Stores typed entries across `Web & 3D`, `AI & ML`, and `Systems`, keeping provisional candidates (`CrowdSense`, `Border-AI`, `Seva Setu`, `Smart Attendance System`, `Lunch Pulse`, `Jarvis AI Assistant`) flagged cleanly `In Development` with unpublished case studies (`caseStudyPublished: false`) until verified documentation and media exist, alongside the published case study for `The AI Odyssey`.
- **Selected Work Stage ([`ProjectsSection.tsx`](src/components/sections/ProjectsSection.tsx)):** Presents `03 / SELECTED WORK`, `"Turning ideas into reality."`, introduction copy, a Featured Project architecture showcase, rounded pill category filters with live superscript totals, and a Dennis Snellenberg-inspired hairline table with fine-pointer `gsap.quickTo` floating previews on desktop and expandable inline drawers on touch devices.
- **Editorial Case Study Template ([`ProjectCaseStudy.tsx`](src/components/projects/ProjectCaseStudy.tsx), [`/projects/[slug]/page.tsx`](src/app/projects/[slug]/page.tsx)):** Renders deep-dive engineering documentation, problem/solution framing, architecture layer breakdowns, verified outcomes vs. honest limitations, repository links, and bidirectional multi-route Lenis + Navbar navigation.

### Phase 7 Experience & Education Vertical Timelines
- **Verification-Gated Timeline Configs ([`experience.ts`](src/config/experience.ts), [`education.ts`](src/config/education.ts)):** Centralizes typed chronological experience records (keeping provisional internships flagged `verified: false` and withheld in production) alongside verified `GLA University, Mathura` (`B.Tech in Computer Science & Engineering`) education records, automatically omitting missing dates, CGPA, logos, or certificates without placeholder fabrication.
- **Minimalist Journey Timelines ([`JourneySection.tsx`](src/components/sections/JourneySection.tsx)):** Combines Brittany Chiang's date-rail / milestone layout with vCard's vertical timeline spine, drawing connecting `1px` tracks smoothly via GSAP ScrollTrigger `scaleY`, activating milestone dots sequentially, and supporting clean reverse-scroll recovery and `prefers-reduced-motion`.

### Phase 8 Recognition Bento Gallery, Certifications & Document Viewer
- **Verified Media & Config Architecture ([`recognition.ts`](src/config/recognition.ts)):** Organizes genuine hackathon photos (`public/assets/hackathons/`), original certificates & lossless PDF thumbnails (`public/assets/certificates/`), verification URLs, and dynamic category filtering (`AI / ML`, `Development`, `Hackathons`) that hides empty categories (`Internships`) and unpublished records in production.
- **Hackathon Bento & 2-Column Certificates Grid ([`RecognitionSection.tsx`](src/components/sections/RecognitionSection.tsx)):** Features the `05 / RECOGNITION` / `"Beyond the code."` header, asymmetric Hackathon Bento showcase (`HackIndia 13th Protocol` featured photo + supporting challenges), and non-cropped `object-contain` aspect-preserved certificates grid.
- **Accessible Lightbox Viewer ([`RecognitionViewer.tsx`](src/components/recognition/RecognitionViewer.tsx)):** Renders via `createPortal(..., document.body)` with `1×`–`2.5×` zoom, drag-to-pan, keyboard navigation (`Escape`, arrows, `+`/`-`), touch swipe support, focus return, and direct **Open PDF** / **Download PDF** controls.

---

## Technology Stack

| Category | Technology | Version | Role in Project |
| :--- | :--- | :--- | :--- |
| Framework | [Next.js](https://nextjs.org/) (App Router, Turbopack) | `16.4.6` | Routing, static prerendering, local font optimization, and React Server/Client boundary orchestration |
| UI Runtime | [React](https://react.dev/) & React DOM | `19.3.0` | Component rendering and `useSyncExternalStore` external-state subscriptions |
| Language | [TypeScript](https://www.typescriptlang.org/) | `^5` | Strict static typing across scene configs, stores, hooks, and shaders |
| Styling | [Tailwind CSS](https://tailwindcss.com/) & `@tailwindcss/turbopack` | `4.3.3` | Utility styling mapped to CSS theme custom properties via `@theme inline` |
| 3D Engine | [Three.js](https://threejs.org/) | `^0.187.0` | WebGL rendering, `CatmullRomCurve3` splines, `InstancedMesh`, and custom GLSL `ShaderMaterial` |
| React Renderer | [`@react-three/fiber`](https://r3f.docs.pmnd.rs/) | `^9.8.2` | Declarative Three.js scene graph and unified `useFrame` render loop |
| 3D Helpers | [`@react-three/drei`](https://drei.docs.pmnd.rs/) | `^10.7.9` | Adaptive frame-rate scaling via `PerformanceMonitor` |
| Animation | [GSAP](https://gsap.com/) (`timeline` & `ScrollTrigger`) | `^3.15.1` | Centralized intro timeline, scroll-scrubbed reveals, and section boundary detection |
| Smooth Scroll | [Lenis](https://lenis.darkroom.engineering/) | `^1.3.30` | Inertia-smoothed wheel/touch scrolling synchronized with GSAP ticker |
| Theming | [`next-themes`](https://github.com/pacocoursey/next-themes) | `^0.4.6` | Class-based dark/light theme management with system preference support |
| Typography | Fontsource Variable (`Unbounded`, `Space Grotesk`, `JetBrains Mono`) | `^5.3.0` | Self-hosted `.woff2` variable fonts loaded via `next/font/local` |

---

## System Architecture

### Runtime & Rendering Architecture

```mermaid
flowchart TD
    RootLayout["RootLayout (Server Component) + Pre-paint Boot Script"] --> Providers["Providers (ThemeProvider + SmoothScrollProvider)"]
    RootLayout --> CanvasHost["CanvasHost (Client Dynamic Boundary, ssr: false)"]
    RootLayout --> Preloader["PreloaderOverlay (Mounted until Intro Complete)"]
    RootLayout --> Orchestrator["IntroOrchestrator (Centralized GSAP Timeline)"]
    RootLayout --> Navbar["Navbar + ThemeToggle"]
    RootLayout --> Page["HomePage (HeroOverlay + AboutSection + ExpertiseSection + ProjectsSection + JourneySection + RecognitionSection + ScrollProgressRail)"]
    RootLayout --> CaseStudyPage["ProjectCaseStudyPage (/projects/[slug] Route)"]

    Providers -->|"Single Lenis + ScrollTrigger Loop"| ScrollStore["scrollStore (scrollState + scrollEnvironmentState)"]
    Orchestrator -->|"Real Loading Milestones"| AssetLoader["assetLoader (DOM + Fonts + DefaultLoadingManager + gl.compile)"]
    Orchestrator -->|"Phase, Formation, Warp, CameraMix"| IntroStore["introStore (Immutable UI Snapshot + Mutable Motion State)"]

    CanvasHost -->|"WebGL Support Check + ErrorBoundary"| PersistentCanvas["PersistentCanvas"]
    PersistentCanvas -->|"Supported"| SpaceScene["SpaceScene (Lighting, FogExp2, PerformanceMonitor)"]
    PersistentCanvas -->|"Unsupported / Context Lost"| WebGLFallback["WebGLFallback (Architectural SVG Backdrop)"]

    SpaceScene --> CameraRig["CameraRig (Single Authoritative Camera Controller)"]
    SpaceScene --> EnvLayers["AtmosphericGlow + ProceduralStars + InstancedDustField"]
    SpaceScene --> IntroLayers["MonogramParticles + HyperspaceStreaks (Unmounted on Complete)"]
    SpaceScene --> Extension["SceneExtensionAnchor (Reserved for Phase 4+ 3D Models)"]

    ScrollStore -->|"Zero-re-render useFrame reads"| CameraRig
    ScrollStore -->|"Sampled chapter multipliers"| EnvLayers
    IntroStore -->|"Damped intro/hyperspace uniforms"| IntroLayers
    IntroStore -->|"Camera entry interpolation"| CameraRig
```

### Entry-to-Scroll Lifecycle Sequence

```mermaid
sequenceDiagram
    participant Boot as Pre-paint Script
    participant Loader as assetLoader & SpaceScene
    participant GSAP as IntroOrchestrator
    participant Scroll as SmoothScrollProvider
    participant Rig as CameraRig

    Boot->>Boot: Check sessionStorage & prefers-reduced-motion
    alt First Visit & Motion Allowed
        Boot-->>Scroll: Set html[data-intro="pending"] (Scroll Locked)
        Loader->>GSAP: Stream real progress (DOM, Fonts, gl.compile) 0% to 100%
        GSAP->>Rig: Assemble DM particle monogram (formation 0 to 1)
        GSAP->>Rig: Trigger HyperspaceStreaks + Camera dive (z 23.5 to 10.6)
        GSAP->>Scroll: Set phase="revealing" (Unlock Lenis + Refresh ScrollTrigger)
        GSAP->>GSAP: Stagger Navbar, Hero, ScrollIndicator -> clearProps
        GSAP->>Boot: Mark sessionStorage + set phase="complete"
    else Same-Session Reload or Reduced Motion
        Boot-->>Scroll: Set html[data-intro="done"] (Immediate Access)
        GSAP->>Rig: Reset introMotionState & snap CameraRig to scrollY
        Scroll->>Rig: Drive 6-chapter CatmullRom spline via ScrollTrigger
    end
```

---

## Repository Structure

<details>
<summary>Expand full directory and module breakdown</summary>

```text
.
├── .gitignore                               # Excludes node_modules, .next, build artifacts, and env files
├── CHANGELOG.md                             # Phase-by-phase engineering history and verified browser/build metrics
├── eslint.config.mjs                        # ESLint 9 flat config (eslint-config-next core-web-vitals + typescript)
├── next.config.ts                           # Transpiles three; enables cacheComponents, partialPrefetching, and Turbopack CSS rules
├── package.json                             # Dependencies and npm scripts (dev, build, start, lint, typecheck)
├── tsconfig.json                            # Strict TypeScript compiler configuration with @/* path alias
├── docs/
│   └── DESIGN_REFERENCE.md                  # Mandatory design reference captures, tokens, layout rules, and Phase 5–7 specs
├── public/                                  # Static SVG icons and favicon assets
└── src/
    ├── app/
    │   ├── fonts/                           # Self-hosted Latin variable .woff2 fonts (Unbounded, Space Grotesk, JetBrains Mono)
    │   ├── projects/
    │   │   └── [slug]/
    │   │       └── page.tsx                 # Dynamic case study route gating unpublished projects via production notFound()
    │   ├── globals.css                      # Theme CSS variables (:root / .dark), Tailwind v4 @theme bindings, reduced-motion & pre-paint CSS
    │   ├── layout.tsx                       # Root layout, local fonts, metadata/viewport, blocking intro boot script, persistent shell
    │   └── page.tsx                         # Main route rendering HeroOverlay, AboutSection, ExpertiseSection, ProjectsSection, JourneySection, RecognitionSection, ScrollProgressRail
    ├── config/
    │   ├── chapters.ts                      # 6-chapter PORTFOLIO_CHAPTERS registry + zero-allocation sampleChapterStateInto()
    │   ├── education.ts                     # Verified EDUCATION_ENTRIES config and reverse-chronological sorting helper
    │   ├── experience.ts                    # Provisional/verified EXPERIENCE_ENTRIES config and production gate helper
    │   ├── expertise.ts                     # TECHNICAL_EXPERTISE_CONFIG for the 4 verified domains rendered in ExpertiseSection
    │   ├── intro.ts                         # INTRO_SESSION_STORAGE_KEY, INTRO_CAMERA_START, and initialization stage labels
    │   ├── profile.ts                       # PERSONAL_PROFILE config (identity, About copy/education, socials, optional portrait & resume paths)
    │   ├── projects.ts                      # Typed PROJECT_CATALOG registry, category metadata, and publication access helpers
    │   ├── recognition.ts                   # Verified HACKATHON_GALLERY_ITEMS & CERTIFICATION_ITEMS config with dynamic filter filtering
    │   ├── scene.ts                         # SCENE_THEMES (dark/light), CAMERA_CHOREOGRAPHY, and QUALITY_PROFILES
    │   └── site.ts                          # SITE_IDENTITY, PHASE_THREE_ANCHORS, and SITE_METADATA
    ├── hooks/
    │   ├── useCompactViewport.ts            # Reactive (max-width: 767px) media query hook
    │   ├── useFinePointer.ts                # Reactive (hover: hover) and (pointer: fine) input detector for cursor previews
    │   ├── useHasMounted.ts                 # Hydration-safe client mount check via useSyncExternalStore
    │   ├── useReducedMotion.ts              # Reactive (prefers-reduced-motion: reduce) hook
    │   ├── useResumeAvailability.ts         # HEAD-check hook enabling resume download only when a real PDF exists
    │   ├── useScenePerformance.ts           # Selects high/balanced/reduced quality profile from viewport, cores, and memory
    │   ├── useScrollParallax.ts             # Reusable GSAP ScrollTrigger scrubbed parallax hook
    │   ├── useScrollReveal.ts               # Reusable GSAP ScrollTrigger reveal hook (4 animation variants)
    │   └── useWebGLSupport.ts               # Cached WebGL2/WebGL1 probe with WEBGL_lose_context cleanup
    ├── lib/
    │   ├── intro/
    │   │   ├── assetLoader.ts               # Real weighted initialization progress tracker (0 -> 1)
    │   │   └── introStore.ts                # Immutable UI state store + mutable introMotionState + skip event bus
    │   ├── math/
    │   │   └── seededRandom.ts              # Deterministic Mulberry32 PRNG
    │   ├── scroll/
    │   │   └── scrollStore.ts               # Mutable scrollState, scrollEnvironmentState, chapter state, and navigation helpers
    │   └── webgl/
    │       └── monogramGeometry.ts          # Parametric "DM" monogram & meridian ring generator for GPU particles
    ├── providers/
    │   ├── Providers.tsx                    # Composes ThemeProvider and SmoothScrollProvider
    │   ├── SmoothScrollProvider.tsx         # Single Lenis + GSAP ScrollTrigger instance, intro scroll lock, and pointer listener
    │   └── ThemeProvider.tsx                # next-themes wrapper (attribute="class", defaultTheme="dark", enableSystem)
    └── components/
        ├── animation/
        │   ├── ChapterSection.tsx           # ScrollTrigger chapter boundary tracker + scrubbed perspective entrance
        │   ├── MaskedTextReveal.tsx         # Overflow-clipped line-by-line typography reveal
        │   ├── ScrollParallax.tsx           # Multi-layer DOM parallax container
        │   └── ScrollReveal.tsx             # Reusable reveal container (fade-up, scale-perspective, stagger-children)
        ├── chapters/
        │   └── ChapterMarkers.tsx           # Temporary marker for upcoming Chapter 06 (Achievements)
        ├── projects/
        │   └── ProjectCaseStudy.tsx         # Reusable editorial case study template for /projects/[slug]
        ├── recognition/
        │   └── RecognitionViewer.tsx        # Portal-based fullscreen zoom/swipe/keyboard/PDF document viewer
        ├── sections/
        │   ├── AboutSection.tsx             # Phase 5 editorial About Me section (#about) following DESIGN_REFERENCE.md
        │   ├── ExpertiseSection.tsx         # Phase 5 2x2 architectural Technical Expertise grid (#skills) following DESIGN_REFERENCE.md
        │   ├── JourneySection.tsx           # Phase 7 Professional Experience & Education vertical timelines (#experience)
        │   ├── ProjectsSection.tsx          # Phase 6 Selected Work archive (#projects) with Featured showcase, filter pills & row previews
        │   └── RecognitionSection.tsx       # Phase 8 Hackathons Bento gallery & 2-column Certifications showcase (#achievements)
        ├── hero/
        │   ├── HeroOverlay.tsx              # Full-screen hero composition with char/word reveals, CTAs, socials, and exit scrub
        │   ├── HeroPortrait.tsx             # Optional masked portrait with parallax and typography-first missing-photo fallback
        │   ├── ScrollIndicator.tsx          # Bottom hero scroll cue and initial depth bar
        │   ├── ScrollProgressRail.tsx       # Fixed chapter + depth rail displayed past the Hero
        │   └── SocialLinks.tsx              # Accessible GitHub, LinkedIn, and LeetCode links with animated underlines
        ├── intro/
        │   ├── IntroOrchestrator.tsx        # Master GSAP timeline + Skip Intro handler + session bypass
        │   └── PreloaderOverlay.tsx         # Initialization readout, Skip Intro button, SVG progress arc, non-WebGL monogram
        ├── layout/
        │   ├── Navbar.tsx                   # Minimal transparent top bar, animated underlines, Escape-closable mobile drawer
        │   └── ThemeToggle.tsx              # Hydration-safe dark/light mode toggle
        ├── ui/
        │   └── MagneticButton.tsx           # Reusable gsap.quickTo magnetic CTA supporting button, anchor, and disabled fallback states
        └── webgl/
            ├── AtmosphericGlow.tsx          # Custom GLSL FBM volumetric glow plane
            ├── CameraRig.tsx                # Single authoritative camera controller (intro dive + scroll spline + parallax)
            ├── CanvasHost.tsx               # Client-only dynamic(() => import("./PersistentCanvas"), { ssr: false })
            ├── HyperspaceStreaks.tsx        # GLSL LineSegments radial streaks during hyperspace transition
            ├── InstancedDustField.tsx       # Single-draw-call InstancedMesh metallic particle field
            ├── MonogramParticles.tsx        # GLSL GPU particle swarm assembling the "DM" monogram
            ├── PersistentCanvas.tsx         # Full-screen R3F Canvas, DPR bounds, ErrorBoundary, and context-loss handling
            ├── ProceduralStars.tsx          # Custom GLSL multi-depth starfield
            ├── SceneExtensionAnchor.tsx     # Reserved world-space anchor ([0, -0.45, -1.2]) for Phase 4+ 3D assets
            ├── SpaceScene.tsx               # Scene lighting, fogExp2, theme color lerping, PerformanceMonitor, shader pre-compile
            └── WebGLFallback.tsx            # Static architectural SVG/radial fallback when WebGL is unavailable or lost
```

</details>

---

## Technical Implementation

### 1. Rendering Architecture & Persistent Context
[`CanvasHost.tsx`](src/components/webgl/CanvasHost.tsx) dynamically imports [`PersistentCanvas.tsx`](src/components/webgl/PersistentCanvas.tsx) with `{ ssr: false }` inside [`layout.tsx`](src/app/layout.tsx), ensuring Three.js never executes during SSR while keeping the WebGL context alive across future routes. [`PersistentCanvas.tsx`](src/components/webgl/PersistentCanvas.tsx) wraps the R3F `<Canvas>` in a `WebGLErrorBoundary` and registers `webglcontextlost` / `webglcontextrestored` listeners.

### 2. Zero-Re-Render State Separation
- **UI State (`useSyncExternalStore`):** [`introStore.ts`](src/lib/intro/introStore.ts) replaces an immutable `currentUISnapshot` object on phase/progress changes so React 19 `useSyncExternalStore` consumers ([`PreloaderOverlay.tsx`](src/components/intro/PreloaderOverlay.tsx), [`SpaceScene.tsx`](src/components/webgl/SpaceScene.tsx), [`ScrollProgressRail.tsx`](src/components/hero/ScrollProgressRail.tsx)) update only on discrete milestones.
- **Frame-Rate State (Mutable Objects):** High-frequency values (`scrollState`, `scrollEnvironmentState`, and `introMotionState`) live in mutable module objects read directly inside R3F `useFrame` callbacks and `subscribeScroll` DOM ref updaters—eliminating React state reconciliation during scrolling and 3D rendering.

### 3. Single Authoritative Camera Controller
[`CameraRig.tsx`](src/components/webgl/CameraRig.tsx) owns all camera position, look-at, FOV, and roll mutations:
- Evaluates `CatmullRomCurve3` splines built from [`PORTFOLIO_CHAPTERS`](src/config/chapters.ts) using frame-rate-independent damping (`THREE.MathUtils.damp`).
- Calls `sampleChapterStateInto()` once per frame to populate `scrollEnvironmentState` (fog density multiplier, key/rim light multipliers, glow scale/opacity, and dust yaw) for [`SpaceScene.tsx`](src/components/webgl/SpaceScene.tsx), [`AtmosphericGlow.tsx`](src/components/webgl/AtmosphericGlow.tsx), and [`InstancedDustField.tsx`](src/components/webgl/InstancedDustField.tsx).
- During Phase 2 entry (`introMotionState.cameraMix < 1`), blends from `INTRO_CAMERA_START` (`z: 23.5`, `fov: 58`) into the Phase 1 Zenith waypoint (`z: 10.6`, `fov: 46`). On mid-page reloads where the intro is already skipped, `hasSnappedInitialRef` snaps initial progress directly to `scrollState.progress` to prevent sweeping across the whole scene.

### 4. Animation Lifecycle & Scroll Synchronization
- **Pre-Paint Guard:** An inline script in [`layout.tsx`](src/app/layout.tsx) sets `document.documentElement.dataset.intro` to `"done"` (if `sessionStorage` contains `dm_portfolio_intro_seen === "1"` or `prefers-reduced-motion: reduce` matches) or `"pending"` before first paint, preventing hero/navbar flashes before hydration.
- **Single Scroll Loop:** [`SmoothScrollProvider.tsx`](src/providers/SmoothScrollProvider.tsx) owns the sole `Lenis` instance and binds `lenis.on("scroll", ScrollTrigger.update)` and `gsap.ticker`. While `phase` is `"loading"`, `"forming"`, or `"hyperspace"`, scrolling is paused; entering `"revealing"` (including immediately via **Skip Intro**) unlocks scrolling and calls `ScrollTrigger.refresh()`.
- **Conflict-Free Handoff:** [`IntroOrchestrator.tsx`](src/components/intro/IntroOrchestrator.tsx) animates inner `[data-intro-reveal]` nodes and invokes `clearProps: "transform,opacity,visibility"` on completion, while [`HeroOverlay.tsx`](src/components/hero/HeroOverlay.tsx) scrubs an outer `stageRef` container from `top top` to `bottom top`. All reusable scroll hooks ([`useScrollReveal.ts`](src/hooks/useScrollReveal.ts), [`useScrollParallax.ts`](src/hooks/useScrollParallax.ts)) wrap animations inside `gsap.context()` and revert cleanly on unmount.

---

## Getting Started

### Prerequisites

- **Node.js:** `>= 20` (developed and verified on Node `v26.10.0`)
- **npm:** `>= 10` (developed and verified on npm `11.19.1`)

### Installation

```bash
git clone https://github.com/devansh-g10/Portfolio.git
cd Portfolio
npm install
```

### Configuration

- **No environment variables or external API keys** are required for Phases 1–8.
- **Self-Hosted Fonts:** Latin variable `.woff2` files for `Unbounded`, `Space Grotesk`, and `JetBrains Mono` are stored locally in [`src/app/fonts/`](src/app/fonts/) so builds succeed offline without contacting Google Fonts.
- **Centralized Profile, Expertise, Projects, Journey, Recognition & Scene Tuning:**
  - Personal identity, About narrative, optional verified education entries, optional portrait, and resume path: [`src/config/profile.ts`](src/config/profile.ts)
  - Four approved Technical Expertise domains: [`src/config/expertise.ts`](src/config/expertise.ts)
  - Typed project showcase, category filters, and case study publication gates: [`src/config/projects.ts`](src/config/projects.ts)
  - Professional Experience and Education timeline entries with production verification gates: [`src/config/experience.ts`](src/config/experience.ts), [`src/config/education.ts`](src/config/education.ts)
  - Hackathons Bento Gallery and Certifications Showcase backed by local verified assets: [`src/config/recognition.ts`](src/config/recognition.ts)
  - Identity and navigation anchors: [`src/config/site.ts`](src/config/site.ts)
  - Theme palettes and quality tiers: [`src/config/scene.ts`](src/config/scene.ts)
  - Chapter waypoints and environmental profiles: [`src/config/chapters.ts`](src/config/chapters.ts)
  - Intro camera start and session storage key: [`src/config/intro.ts`](src/config/intro.ts)

### Execution Commands

```bash
# Start development server with Turbopack at http://localhost:3000
npm run dev

# Build optimized production bundle
npm run build

# Serve production build locally at http://localhost:3000
npm run start
```

---

## Performance Optimization

Every optimization listed below is implemented directly in the current codebase:

- **Single-Draw-Call Geometry:** `ProceduralStars` (`Points`), `InstancedDustField` (`InstancedMesh`), `MonogramParticles` (`Points`), and `HyperspaceStreaks` (`LineSegments`) each render in a single WebGL draw call.
- **Lifecycle Resource Disposal:** `MonogramParticles` and `HyperspaceStreaks` mount only while `introPhase !== "complete"` and call `geometry.dispose()` on unmount, eliminating intro GPU overhead once the homepage settles.
- **Hardware-Aware Quality & Adaptive DPR:** [`useScenePerformance.ts`](src/hooks/useScenePerformance.ts) inspects `window.innerWidth`, `navigator.hardwareConcurrency`, and `navigator.deviceMemory` to pick `high`, `balanced`, or `reduced` star/dust counts and DPR bounds, paired with `@react-three/drei`'s `<PerformanceMonitor>` in [`SpaceScene.tsx`](src/components/webgl/SpaceScene.tsx) to scale DPR dynamically under load.
- **Zero Per-Frame Allocations:** Scratch `THREE.Vector3`, `THREE.Color`, `THREE.Object3D`, and `SampledEnvironmentState` instances are pre-allocated outside `useFrame`; frame deltas are clamped (`Math.min(rawDelta, 0.05)`).
- **On-Demand Rendering:** Under `prefers-reduced-motion: reduce`, `<Canvas>` switches to `frameloop="demand"`, invalidating frames only on scroll, theme, or quality updates.
- **Shader Warm-Up & Debounced Resize:** [`SpaceScene.tsx`](src/components/webgl/SpaceScene.tsx) hints compilation via `gl.compile(scene, camera)` prior to completing loading, and [`SmoothScrollProvider.tsx`](src/providers/SmoothScrollProvider.tsx) debounces `ResizeObserver` `ScrollTrigger.refresh()` calls through `requestAnimationFrame`.

---

## Accessibility and Responsiveness

- **Reduced Motion Support:** [`useReducedMotion.ts`](src/hooks/useReducedMotion.ts) subscribes to `(prefers-reduced-motion: reduce)` via `useSyncExternalStore`. When enabled, the boot script and [`IntroOrchestrator.tsx`](src/components/intro/IntroOrchestrator.tsx) bypass the intro, [`SmoothScrollProvider.tsx`](src/providers/SmoothScrollProvider.tsx) disables Lenis inertia, [`CameraRig.tsx`](src/components/webgl/CameraRig.tsx) disables drift/parallax/roll, and scroll hooks clear transforms while preserving content visibility.
- **WebGL Fallback & Recovery:** [`useWebGLSupport.ts`](src/hooks/useWebGLSupport.ts) probes WebGL2/WebGL1 and immediately releases the temporary probe context via `WEBGL_lose_context`. If WebGL is unsupported, lost, or errors, [`PersistentCanvas.tsx`](src/components/webgl/PersistentCanvas.tsx) renders [`WebGLFallback.tsx`](src/components/webgl/WebGLFallback.tsx) and [`PreloaderOverlay.tsx`](src/components/intro/PreloaderOverlay.tsx) renders an animated SVG `"DM"` stroke monogram.
- **Semantic Landmarks & Keyboard Controls:** Interactive controls expose `aria-label`, `aria-pressed`, `aria-expanded`, `aria-controls`, `aria-current="location"`, and `focus-visible` outlines. Faded-out hero/scroll cues toggle `visibility: hidden` and `pointer-events: none` so keyboard focus does not land on invisible controls.
- **Responsive Design:** Fluid typography uses `clamp()`, [`CameraRig.tsx`](src/components/webgl/CameraRig.tsx) adjusts camera Z distance on portrait aspect ratios (`aspect < 0.78`), [`useCompactViewport.ts`](src/hooks/useCompactViewport.ts) attenuates GSAP travel/tilt below `768px`, and [`Navbar.tsx`](src/components/layout/Navbar.tsx) collapses desktop chapter links into an accessible mobile/tablet drawer below `1024px`.

---

## Testing and Code Quality

### Available Quality Commands

```bash
npm run lint       # Run ESLint (eslint-config-next/core-web-vitals + typescript)
npm run typecheck  # Run TypeScript strict type check (tsc --noEmit)
npm run build      # Verify Turbopack production compilation and static prerendering
```

> **Note:** No automated unit or end-to-end test framework (such as Vitest, Jest, or Playwright) is currently installed in `package.json`.

### Observed Verification Results (Current Commit)

The checks below were executed against the production build (`npm run build` + isolated production server via headless Chrome CDP):

- **Static Verification:**
  - `npm run lint`: Passed (`0` errors, `0` warnings).
  - `npm run typecheck`: Passed (`0` errors).
  - `npm run build`: Passed (`Compiled successfully`, prerendering `/` alongside `/_not-found` and static published route `/projects/the-ai-odyssey`).
- **Phase 5–8 Runtime Checks (`1440×900` Desktop, `768×1024` Tablet & `375×812` Mobile):**
  - **Entry, Hero & Navigation:** Verified `Skip Intro`, Hero identity/CTAs intact, Navbar anchor jumps (`02 About`, `04 Projects`, `05 Experience`, `06 Achievements`), and Light/Dark theme toggling (`rgb(236, 234, 227)` background).
  - **About Me (`#about`) & Technical Expertise (`#skills`):** Confirmed `02 / ABOUT ME` two-column desktop composition, `0` unverified portrait images, centered `My Expertise` `2×2` grid fitting cleanly above `ScrollProgressRail`, and single-column mobile collapse with `0` horizontal overflow.
  - **Selected Work (`#projects`), Filtering & Case Studies (`/projects/[slug]`):** Confirmed `03 / SELECTED WORK` headline, Featured `The AI Odyssey` showcase, category filters (`All: 7`, `Web & 3D: 1`, `AI & ML: 4`, `Systems: 2`), inline touch drawer toggle (`touchDrawerExpanded: true` on `375×812`), verified `/projects/the-ai-odyssey` route + GitHub link + browser `history.back()` return, and streamed Next.js 404 fallback (`NEXT_HTTP_ERROR_FALLBACK;404`, zero leaked case study markup) for unpublished routes (`/projects/crowdsense`).
  - **Journey Timelines (`#experience`):** Confirmed `04 / MY JOURNEY` eyebrow, `"Every step. A new milestone."`, progressive vertical spine drawing, verified `GLA University, Mathura` and `B.Tech in Computer Science & Engineering`, and strict production withholding of unverified internship credentials (`exposesProvisionalShadowFox: false`, `exposesFakeCGPA: false`).
  - **Recognition, Certificates & Document Viewer (`#achievements`):** Confirmed `05 / RECOGNITION` / `"Beyond the code."`, `5` Hackathon Bento tiles, `16` loaded images (`brokenImgs: 0`), `200 OK` PDF delivery (`coursera-machine-learning-specialization.pdf`), `2-column` desktop grid (`allCount: 11`) and `1-column` mobile grid, dynamic hiding of empty `Internships` category (`["All 11", "AI / ML 5", "Development 2", "Hackathons 4"]`), fullscreen portal `RecognitionViewer` zoom (`100% → 150%`), Next slide navigation, and `Escape` focus restoration.
  - **Bidirectional Scroll, Responsiveness & Reduced Motion:** Verified reverse scrolling across chapters (`experienceOpacity: "1"`), `0` horizontal overflow at `1440×900`, `768×1024`, and `375×812`, `prefers-reduced-motion: reduce` (`bentoOpacities` & `certOpacities` all `"1"`), and `CONSOLE_OR_PAGE_ERRORS: []`.

---

## Development Roadmap

| Phase | Scope | Status |
| :--- | :--- | :--- |
| **Phase 1** | Persistent R3F canvas, procedural starfield, instanced dust, FBM atmospheric glow, themes, minimal navbar, reduced motion, WebGL fallback | Completed |
| **Phase 2** | Real `0%`–`100%` asset loader, GPU `"DM"` monogram particle swarm, hyperspace star streaks, camera entry dive, centralized GSAP timeline, `Skip Intro`, session replay guard | Completed |
| **Phase 3** | Multi-chapter camera spline (`PORTFOLIO_CHAPTERS`), environmental lighting/fog modulation, reusable GSAP reveal/parallax hooks, masked typography, temporary chapter markers, progress rail | Completed |
| **Phase 4** | Centralized `PERSONAL_PROFILE` config, full-screen hero composition, char/word-masked typography choreography, magnetic CTAs, social links, missing portrait/resume fallbacks, and accessible navigation | Completed |
| **Phase 5** | `docs/DESIGN_REFERENCE.md` spec, reference-aligned About Me section (`#about`), `2×2` Technical Expertise section (`#skills`), reversible scroll choreography, and `ChapterMarkers` refactor | Completed |
| **Phase 6** | Typed project registry (`projects.ts`), reference-aligned Selected Work (`#projects`), category filters, cursor/touch row previews, reusable `/projects/[slug]` case study routes, and App Router navigation sync | Completed |
| **Phase 7** | `04 / MY JOURNEY` Experience & Education vertical timelines (`experience.ts`, `education.ts`, `JourneySection.tsx`) with scroll-drawn rails, verified-only production gating, and responsive alignment | Completed |
| **Phase 8** | `05 / RECOGNITION` (`recognition.ts`, `RecognitionSection.tsx`, `RecognitionViewer.tsx`) uniting Hackathon Bento gallery, non-cropped `2-column` certificate showcase, empty-category filtering, PDF previews, and accessible fullscreen lightbox | Completed |
| **Phase 9** | Coding Journey, GitHub REST and GraphQL integration, verified LeetCode snapshot | Implemented |
| **Future** | Optional centerpiece 3D assets inside `SceneExtensionAnchor`, automated unit/E2E test suite, and public deployment | Planned |

---

## Known Limitations

- **Unconnected Assets Retained Untouched Outside Phase Scope:** User-supplied assets in `public/assets/resume/Devansh_Maheshwari_Resume.pdf` (plus an empty `0`-byte `MachineLearning.pdf` file in `public/assets/certificates/`) exist on disk, while Phases 1–7 configurations (`PERSONAL_PROFILE.resume.href`, provisional internships in `experience.ts`, and provisional projects in `projects.ts`) remain intentionally unmodified per strict phase boundaries.
- **Unverified Metadata Fields Omitted:** Hackathon `projectName` / `repoUrl` fields and an external `verifyUrl` for Microsoft SQL AI remain `null` until supplied; empty `Internships` certificate category stays hidden automatically.
- **Reference Inaccessibility (`gokulportfolio.tech`):** Headless Chrome returned `ERR_CONNECTION_REFUSED` when inspecting `https://gokulportfolio.tech/`, so certificate gallery layout followed the fixed 2-column non-cropped specification recorded in [`docs/DESIGN_REFERENCE.md`](docs/DESIGN_REFERENCE.md).
- **Streamed 404 Under `cacheComponents`:** [`next.config.ts`](next.config.ts) enables `cacheComponents: true` (Partial Prerendering), which precludes `export const dynamicParams = false` on `/projects/[slug]` — unpublished slugs stream the Next.js `notFound()` 404 fallback payload rather than returning an unstreamed raw HTTP `404` status header.
- **Reference Inspection Mode:** Initial browser-extension inspection could not connect because local desktop Chrome did not have `DevToolsActivePort` enabled, so reachable reference sites were inspected via isolated headless Chrome CDP scripts documented in [`docs/DESIGN_REFERENCE.md`](docs/DESIGN_REFERENCE.md).
- **No Automated Test Suite in Repository:** Verification currently relies on `eslint`, `tsc --noEmit`, `next build`, and manual/scripted browser inspection rather than an in-repo Vitest or Playwright test suite.
- **Software WebGL in Headless Validation:** Automated headless Chrome verification ran via SwiftShader (`--use-angle=swiftshader`); real mobile GPU thermal throttling and high-DPR hardware frame pacing should be verified on physical devices as heavier Phase 5+ 3D meshes are added.
- **No Root `LICENSE` File Yet:** A repository-level `LICENSE` file has not yet been committed (see [License and Asset Attribution](#license-and-asset-attribution)).
- **Experimental Next.js Flags:** [`next.config.ts`](next.config.ts) enables `cacheComponents: true` and `partialPrefetching: true` (from the Next.js `16.4.6` template); currently only static routes (`/` and `/_not-found`) exist.

---

## Contributing

Contributions, architectural suggestions, and bug reports are welcome once Phase 4+ opens or for improvements to the existing spatial and animation core.

1. **Fork & Clone:** Fork the repository and create a branch from `main`.
2. **Branch Naming:** Use descriptive prefixes:
   - `feat/<scope>` (new feature or chapter module)
   - `fix/<scope>` (bug fix or animation/shader correction)
   - `docs/<scope>` (documentation improvements)
   - `refactor/<scope>` (internal cleanup preserving behavior)
3. **Commit Convention:** Follow clear imperative messages (e.g., `feat(webgl): add adaptive shader LOD` or `docs(readme): clarify camera spline waypoints`).
4. **Pull Request Checklist:**
   - Run `npm run lint`, `npm run typecheck`, and `npm run build` with zero errors or warnings.
   - Verify desktop (`>= 1024px`) and mobile (`375px`) layouts in both dark and light themes.
   - Verify `prefers-reduced-motion: reduce` behavior and ensure all GSAP timelines/Three.js resources dispose cleanly on unmount.

---

## License and Asset Attribution

### Repository License
No `LICENSE` file is currently present in the repository root. Until a license file is added by the author, all rights to the original source code and visual design remain reserved by the repository owner.

### Third-Party Dependencies & Fonts

<details>
<summary>View verified third-party package and font licenses</summary>

| Asset / Package | Version | License | Attribution / Source |
| :--- | :--- | :--- | :--- |
| `next` | `16.4.6` | MIT | Vercel / Next.js Authors |
| `react`, `react-dom` | `19.3.0` | MIT | Meta Platforms, Inc. and contributors |
| `three` | `^0.187.0` | MIT | Three.js Authors |
| `@react-three/fiber` | `^9.8.2` | MIT | Poimandres (`pmndrs`) |
| `@react-three/drei` | `^10.7.9` | MIT | Poimandres (`pmndrs`) |
| `lenis` | `^1.3.30` | MIT | darkroom.engineering |
| `next-themes` | `^0.4.6` | MIT | Paco Coursey |
| `tailwindcss` | `4.3.3` | MIT | Tailwind Labs, Inc. |
| `gsap` | `^3.15.1` | Standard "No Charge" License | GreenSock (`https://gsap.com/standard-license`) |
| `@fontsource-variable/unbounded` | `^5.3.0` | SIL OFL 1.1 | The Unbounded Project Authors (via Fontsource) |
| `@fontsource-variable/space-grotesk` | `^5.3.0` | SIL OFL 1.1 | The Space Grotesk Project Authors (via Fontsource) |
| `@fontsource-variable/jetbrains-mono` | `^5.3.0` | SIL OFL 1.1 | The JetBrains Mono Project Authors (via Fontsource) |

</details>

---

## Author and Contact

The final section is **07 Contact** (Coding remains removed). Its public Gmail address is configured in `src/config/profile.ts`.

Contact delivery uses the server-only `/api/contact` route. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` in Vercel for the deployment environment, then redeploy. Use a Resend-verified sender; the visitor's address is used only as Reply-To. Do not put credentials in client code or `NEXT_PUBLIC_` variables. See `.env.example` for local setup.

The route validates and bounds input, checks same-origin requests, rejects honeypot/instant submissions, and uses atomic Redis counters (five requests per IP per ten minutes and five per email per hour). It fails closed if rate limiting or delivery is unavailable. Identical messages share a Resend idempotency key for the provider's 24-hour deduplication window. This is basic spam protection, not a CAPTCHA. No email content or raw IP is stored in Redis.

Run `node --test tests/contact.test.mjs` on Node 22.15+ to test the actual route with mocked external services. These tests establish acceptance handling, not real inbox delivery. After deployment, submit one uniquely titled message, confirm Resend reports delivery and verify it arrives in Gmail with the correct Reply-To. A provider acceptance ID alone does not prove inbox arrival.

**Devansh Maheshwari** — Software Engineer & ML Developer

- **GitHub:** [github.com/devansh-g10](https://github.com/devansh-g10)
- **Repository:** [github.com/devansh-g10/Portfolio](https://github.com/devansh-g10/Portfolio)
- **LinkedIn:** [linkedin.com/in/devansh-maheshwari-59b46a219](https://www.linkedin.com/in/devansh-maheshwari-59b46a219/)
- **LeetCode:** [leetcode.com/u/Devansh_Maheshwari13](https://leetcode.com/u/Devansh_Maheshwari13/)

## Phase 9 data and configuration

The Coding Journey follows Recognition at `/#coding`. Anonymous GitHub REST requests enumerate the account's public repositories. Stars received are the sum of their stargazer counts, including forks. The selected repository list uses an explicit list of MIT-licensed projects and identifies forks.

Copy `.env.example` to `.env.local` and set `GITHUB_TOKEN` to a public-read token to enable the past year's contribution calendar. Use a token with access only to public repositories. Only the server route calls GitHub GraphQL. A missing token hides the calendar and its total.

REST and GraphQL have independent one-hour, per-process caches. Concurrent requests share one refresh. Each refresh has a seven-second deadline. Errors back off for at least a minute and honor GitHub retry/reset headers. A dated previous result can be shown for up to 24 hours. Cold starts begin with empty caches.

The local LeetCode snapshot lives in `src/config/coding.ts`. On 2026-12-04 the account's public LeetCode profile query returned accepted counts by difficulty, contest rating and attendance, and badge names. To refresh, verify these fields for the exact username, reconcile the difficulty sum with All, then update the values and date together. The application makes no runtime LeetCode requests.

Run `node --test tests/coding.test.mjs` with Node 22.18+ for cache, credential, pagination, privacy and failure-path checks.
