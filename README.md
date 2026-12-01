# Devansh Maheshwari — Portfolio (Phases 1–3)

Cinematic WebGL portfolio for **Devansh Maheshwari** (Software Engineer & ML Developer), built with Next.js App Router, TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP ScrollTrigger, Lenis, and Next Themes.

> **Current Scope:** Phases **1** (persistent 3D space environment), **2** (cinematic preloader & hyperspace entry), and **3** (reusable scroll-driven cinematic animation engine & multi-chapter camera trajectory) are implemented. Phase 4+ full section content, 3D robot models, certificates, and backend endpoints are intentionally deferred.

---

## Tech Stack

- **Framework:** Next.js 16 (`16.4.6`, App Router, Turbopack)
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS custom property design tokens
- **3D & Shaders:** Three.js (`0.187.0`), `@react-three/fiber` (`9.8.2`), `@react-three/drei` (`10.7.9`), custom GLSL shaders
- **Scroll & Choreography:** Lenis (`1.3.30`) + GSAP (`3.15.1`, `timeline` & `ScrollTrigger`)
- **Theming:** `next-themes` (`0.4.6`, `dark` and `light` modes with synchronized WebGL color interpolation)
- **Typography:** Self-hosted variable fonts via `next/font/local` (`Unbounded`, `Space Grotesk`, `JetBrains Mono`)

---

## Architecture & Key Files

```text
src/
├── app/
│   ├── fonts/                     # Self-hosted Latin variable .woff2 fonts
│   ├── globals.css                # Shared dark/light design tokens, Tailwind v4 @theme bindings, pre-hydration intro guard
│   ├── layout.tsx                 # Root layout with pre-paint intro/session check, Providers, CanvasHost, PreloaderOverlay, IntroOrchestrator, Navbar
│   └── page.tsx                   # Renders HeroOverlay, ChapterMarkers, and ScrollProgressRail
├── config/
│   ├── chapters.ts                # Phase 3 authoritative 6-chapter registry (camera waypoints, roll/FOV, environment multipliers) + sampleChapterStateInto()
│   ├── intro.ts                   # Intro sessionStorage key, deep-space camera start state, and initialization labels
│   ├── scene.ts                   # WebGL theme palettes, hardware quality tiers, and chapter-derived CAMERA_CHOREOGRAPHY
│   └── site.ts                    # Identity metadata and PHASE_THREE_ANCHORS for Navbar navigation
├── hooks/
│   ├── useCompactViewport.ts      # Reactive (max-width: 767px) hook for lightweight mobile motion scaling
│   ├── useHasMounted.ts           # SSR-safe hydration check via useSyncExternalStore
│   ├── useReducedMotion.ts        # Reactive prefers-reduced-motion media query hook
│   ├── useScenePerformance.ts     # Hardware concurrency, memory, and viewport tier selector
│   ├── useScrollParallax.ts       # Reusable GSAP ScrollTrigger scrubbed parallax hook with gsap.context() cleanup
│   ├── useScrollReveal.ts         # Reusable GSAP ScrollTrigger reveal hook (masked-line, fade-up, scale-perspective, stagger-children)
│   └── useWebGLSupport.ts         # Client WebGL2/WebGL1 probe with probe-context disposal
├── lib/
│   ├── intro/
│   │   ├── assetLoader.ts         # Real 0%–100% progress tracker (DOM, document.fonts, THREE.DefaultLoadingManager, WebGL compile)
│   │   └── introStore.ts          # Immutable UI snapshot store + mutable motion state for zero-re-render useFrame reads
│   ├── math/
│   │   └── seededRandom.ts        # Deterministic Mulberry32 PRNG
│   ├── scroll/
│   │   └── scrollStore.ts         # Frame-accurate scrollState, scrollEnvironmentState, active chapter state, and scrollToChapter()
│   └── webgl/
│       └── monogramGeometry.ts    # Parametric "DM" monogram & meridian ring coordinate sampler
├── providers/
│   ├── Providers.tsx              # Root provider composition
│   ├── SmoothScrollProvider.tsx   # Single Lenis + GSAP ScrollTrigger ticker, intro lock/unlock, chapter navigation, pointer tracking
│   └── ThemeProvider.tsx          # next-themes class provider
└── components/
    ├── animation/
    │   ├── ChapterSection.tsx     # Reusable chapter landmark registering active ScrollTrigger boundaries & scrubbed entrance
    │   ├── MaskedTextReveal.tsx   # Reusable masked-line typography reveal component
    │   ├── ScrollParallax.tsx     # Reusable multi-layer DOM depth parallax wrapper
    │   └── ScrollReveal.tsx       # Reusable scroll-triggered / scrubbed reveal wrapper
    ├── chapters/
    │   └── ChapterMarkers.tsx     # Minimal Phase 3 temporary section markers for About, Skills, Projects, Experience, Achievements
    ├── hero/
    │   ├── HeroOverlay.tsx        # Hero identity composition with scrubbed exit transition into Chapter 02
    │   ├── ScrollIndicator.tsx    # Initial bottom scroll cue and depth readout
    │   └── ScrollProgressRail.tsx # Persistent unobtrusive chapter & normalized depth rail active past the Hero
    ├── intro/
    │   ├── IntroOrchestrator.tsx  # Centralized GSAP timeline coordinating loading, monogram lock-in, hyperspace, camera entry, and staggered UI reveal
    │   └── PreloaderOverlay.tsx   # Full-screen preloader UI with SVG meridian progress ring, Skip Intro, and non-WebGL SVG monogram fallback
    ├── layout/
    │   ├── Navbar.tsx             # Minimal transparent top bar with 6 chapter waypoints & responsive mobile/tablet drawer
    │   └── ThemeToggle.tsx        # Accessible dark/light theme switcher
    └── webgl/
        ├── AtmosphericGlow.tsx    # Custom GLSL volumetric halo modulated by chapter glow multipliers & scale
        ├── CameraRig.tsx          # Single authoritative camera controller interpolating across chapter Catmull-Rom splines, FOV, roll, intro dive, and parallax
        ├── CanvasHost.tsx         # Client-only next/dynamic boundary (ssr: false)
        ├── HyperspaceStreaks.tsx  # Single-draw-call GLSL LineSegments radial star streaks (active during intro only)
        ├── InstancedDustField.tsx # Single-draw-call InstancedMesh metallic particle field with chapter depth tilt
        ├── MonogramParticles.tsx  # Single-draw-call GLSL GPU particle swarm converging into the "DM" monogram
        ├── PersistentCanvas.tsx   # Persistent full-screen R3F Canvas with ErrorBoundary and context-loss recovery
        ├── ProceduralStars.tsx    # Custom GLSL multi-depth starfield with twinkle, spectral tinting, and parallax
        ├── SceneExtensionAnchor.tsx # Empty focal mount anchor reserved for future robot models & shaders
        ├── SpaceScene.tsx         # Theme interpolation, dynamic chapter-modulated fog & lights, PerformanceMonitor, and scene layers
        └── WebGLFallback.tsx      # Architectural non-WebGL / context-lost fallback backdrop
```

---

## Phase 3 Animation Architecture

1. **Single Authoritative Camera Controller (`CameraRig` + `chapters.ts`)**
   - `PORTFOLIO_CHAPTERS` defines 6 configurable camera waypoints (`position`, `target`, `fov`, `roll`) and environmental multipliers across `Zenith`, `About`, `Skills`, `Projects`, `Experience`, and `Achievements`.
   - `CameraRig` samples a `THREE.CatmullRomCurve3` position and target spline using damped normalized `scrollState.progress`, blends smoothly from `introMotionState.cameraMix` during entry, layers damped cursor parallax and subtle banking roll, and snaps initial scroll progress cleanly on mid-page reloads.

2. **Unified Lenis + GSAP ScrollTrigger Pipeline (`SmoothScrollProvider` + `scrollStore`)**
   - One `Lenis` instance synchronized with `gsap.ticker` and `ScrollTrigger.update` feeds normalized `[0, 1]` scroll progress and velocity into `scrollState` without triggering React state re-renders inside `useFrame`.
   - `SpaceScene`, `AtmosphericGlow`, and `InstancedDustField` read the shared pre-allocated `scrollEnvironmentState` interpolated by `sampleChapterStateInto()` to modulate fog density, directional light intensity/orbit, glow scale/opacity, and dust yaw per chapter.

3. **Reusable Scroll Hooks & Components**
   - `useScrollReveal` (`masked-line`, `fade-up`, `scale-perspective`, `stagger-children`), `useScrollParallax`, `MaskedTextReveal`, `ScrollReveal`, `ScrollParallax`, and `ChapterSection` manage isolated `gsap.context()` scopes that automatically revert on unmount, scale down motion travel on compact mobile viewports (`useCompactViewport`), and disable transforms under `prefers-reduced-motion`.

---

## Executed Validation & Test Results (Phase 3)

- **Static Checks & Production Build (executed after code edits):**
  - `npm run lint` (`eslint`) — **Passed** (`0` errors, `0` warnings).
  - `npm run typecheck` (`tsc --noEmit`) — **Passed** (`0` errors).
  - `npm run build` (`next build`) — **Passed**; static prerender completed for `/` and `/_not-found`.
- **Live Production Runtime Verification (`next start --port 3000` via headless Chrome CDP):**
  - **Skip Intro & Immediate Navbar Jump (`1440×900`):** Clicking **Skip Intro** cleared `PreloaderOverlay` (`preloaderMounted: false`, `introAttr: "done"`) and unlocked Lenis immediately; clicking **02 About** scrolled cleanly to `scrollY: 900`, updating `ScrollProgressRail` (`02/06 · ABOUT`, `0.22`) and `Navbar` (`activeNav: "02About"`).
  - **Rapid Forward & Reverse Scroll:** Rapid jump to bottom reached `scrollY: 4140` (`06/06 · ACHIEVEMENTS`, `1.00`), followed by rapid reverse jump to `#skills` (`scrollY: 1728`, `03/06 · SKILLS`, `activeNav: "03Skills"`).
  - **Theme Switching & Mid-Scroll Refresh:** Toggled Light theme (`rgb(236, 234, 227)`) and navigated to `#projects` (`scrollY: 2556`, `04/06 · PROJECTS`); `Page.reload()` restored at `scrollY: 2556` without replaying the intro (`preloaderMounted: false`, `projectsOpacity: "1"`).
  - **Responsive Resizing & Mobile (`1024×768` & `375×812`):** `1024×768` reported `scrollWidth: 1009` (`<= 1024`); `375×812` mobile reported `scrollWidth: 375`, `railRight: 355` (`<= 375`, `02/06 · ABOUT`), zero horizontal overflow.
  - **Reduced Motion & Console Health:** Emulating `prefers-reduced-motion: reduce` kept `#experience` immediately visible (`expOpacity: "1"`) with `05/06 · EXPERIENCE` active and `CONSOLE_ERRORS: []`.

## Remaining Limitations

- **Placeholder Content:** `ChapterMarkers` (`About`, `Skills`, `Projects`, `Experience`, `Achievements`) intentionally renders temporary editorial markers; full portfolio content, 3D robot models, and interactive project previews belong to Phase 4+.
- **Headless Software WebGL:** Automated CDP checks ran under SwiftShader (`--use-angle=swiftshader`); real mobile/desktop hardware GPU frame pacing under high-DPR displays should also be spot-checked interactively when adding heavy Phase 4+ 3D assets.

---

## Running Locally

```bash
npm install
npm run dev       # Development server (http://localhost:3000)
npm run lint      # ESLint
npm run typecheck # TypeScript compiler check
npm run build     # Production build
npm run start     # Production server (http://localhost:3000)
```
