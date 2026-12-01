# Review 04: full codebase review

Date: 1 December 2026 · Commit reviewed: `9040d7e` (main, clean tree) · Report only, no code changed.

## Checks actually run

| Check | Result |
| --- | --- |
| `npm run lint` | PASS (no findings) |
| `npm test` (Vitest) | PASS, 71/71 |
| `npm run typecheck` | **FAIL**: `ribbon-renderer.ts(9,8): Cannot find module 'three'` |
| `npm run build` | **FAIL**: same type error |
| `scripts/check-contrast.mjs` | PASS, all declared pairs |
| `scripts/check-motion-bundle.mjs` | Not run (needs a successful build and HTML file) |
| Browser / Lighthouse / 360px / WebGL | Not exercised, still BLOCKED |

## High

1. **Production build fails locally.** `three` and `@types/three` are in `package.json` and `package-lock.json`, but they're missing from `node_modules`. Running `npm ci` should fix it. The code still depends on them, so CI with a fresh install would pass while this checkout can't build.
2. **The whole WebGL ribbon and cursor stack is dead code.** `RibbonExperience`, `ribbon-renderer.ts`, `cursor-trail.ts` and `RibbonFallback` (used only by a unit test) are no longer rendered anywhere. Commit `d7f2a1f` replaced them with `BackgroundStage`. Related leftovers: the `three`/`@types/three` dependencies, the `.ribbon-*`, `.motion-toggle`, `.decorative-cursor` and `.closing-art` CSS, and the unused `gymConfig.hero.motion` and `gymConfig.hero.image` entries. AGENTS.md still describes Phase 2 ribbons and the closing reprise as implemented. Decide whether to wire the stack back in or delete it and update the docs. Right now it is the only thing breaking type checking.
3. **The unverified phone number is shown in production** (`src/components/sections/contact.tsx:21-28`). Links are correctly disabled, but the text `+91 79042 69276` and "Preview contact number — verification pending." still render in every production build. AGENTS.md says unknown content is labelled in preview and omitted in production.
4. **The hero H1 has no space between its parts** (`src/components/sections/hero.tsx:13-16`). `{name}<span>IN {branch}.</span>` gives the text "SOLID FITNESSIN Velachery." The CSS `display:block` only separates them visually. Screen readers and search engines read the joined text. Add `{' '}` before the span.
5. **The sticky WhatsApp button is permanently disabled in production** (`sticky-whatsapp-button.tsx:28-36`). When `contactLinks.whatsapp` is null, it still renders a fixed, disabled "WhatsApp" button over mobile content. It should return `null` when there is no link.

## Medium: performance and efficiency

6. **The footer year makes every page dynamic** (`footer.tsx:13-20`). `await connection()` turns the copyright into a per-request dynamic hole on every route, including `/privacy` and 404, which would otherwise be fully static. Use `'use cache'` with `cacheLife('days')`, or the build year.
7. **`BackgroundStage` does work on every resize** (`background-stage.tsx:48, 99`):
   - Each `resize` event disconnects and rebuilds both IntersectionObservers. On mobile, showing or hiding the URL bar fires `resize` while scrolling.
   - Each `resize` also calls `setCapabilities` with a new object, which re-renders the component, even though the `matchMedia` change listeners already cover this.
   - Use `rootMargin: '150% 0px'` (relative to the root) and drop both resize listeners.
8. **Desktop parallax removes the background crossfade.** `.background-stage img[data-parallax] { transition: none }` (`globals.css:1508`) applies to the active image. On desktop, the incoming background therefore appears instantly instead of fading in over 900 ms.
9. **The hidden logo variant downloads on every page** (`brand-logo.tsx:23-31`). `.brand-logo-light` is always `display:none`, but the navbar passes `eager`, so the 547×194 PNG (~26 KB) is fetched anyway. Footer instances are lazy.
10. **All of `gymConfig` ships to the client.** The client components `Navbar`, `TrialForm` and `StickyWhatsAppButton` import `gymConfig` directly or through `lib/*`, so all of it goes into the client JS, including the ~3 KB of privacy text. Pass the few values they need as props from server components.
11. **The same content renders several times.** Plans appear in the story Plans panel, the Pricing section, the FAQ answer and the trial `<select>`. Training and Visit content also appears both in the story and in the full sections. This means extra DOM and hydration, and a long, repetitive page on mobile.
12. **Minor:**
    - `createPlanWhatsAppLink` is called twice per pricing card (`pricing.tsx:55-58`).
    - `StoryStage` sets the constant `--story-step: 560px` from JS on every measure, although the CSS already defaults to it.
    - `advanceParticles` allocates two arrays per frame (dead code anyway).

## Medium: behaviour and UX

13. **Scroll-driven panels freeze after a click in the story** (`story-stage.tsx:79-83`). Panels stop advancing while focus is inside the section. Clicking a story nav link or radio leaves focus there, so scrolling no longer changes panels until focus moves elsewhere. Consider releasing the lock when the scroll moves past the focused panel's step, or only locking for `:focus-visible`.
14. **Mobile validation rejects a common Indian format** (`lib/trial-form.ts:15-16`). A leading-0 trunk prefix such as `079042 69276` fails `^\+?[1-9]`. Strip a single leading `0` or accept it explicitly.
15. **Placeholder text shows in production** (`location.tsx:40`). "Opening hours: To be confirmed" renders in production, which conflicts with omit-in-production.

## Low: maintainability and rule conformance

16. **Hardcoded display text** contradicts AGENTS.md ("All displayed text … comes from gym-config.ts"). Examples:
    - Hero: "Request a Trial", "WhatsApp", "Contact actions are unavailable…"
    - Contact: "Contact the gym", "Enquire on WhatsApp ↗"
    - TrialForm: all labels, error and status strings, and 'month'/'months'
    - Navbar: "Explore the gym", "Coming soon", "Request a trial"
    - Location: "Get Directions", "View on Google Business", "Opening hours:", "Load map"
    - ContactAction: the unavailable notice
    - Testimonials: "Content placeholder", although `interface.placeholder` exists
    - `lib/trial-form.ts`: "month"/"months" in the WhatsApp message
17. **Navigation is keyed by display labels** (`navbar.tsx:13-28`). Changing a label in `gymConfig.navigation` silently drops the link. The `aria-disabled` "Available in a later section" / "Coming soon" branches are unreachable. Store `{label, href, visible}` in config.
18. **Duplicated helpers:**
    - The `rupees` `Intl.NumberFormat` is defined three times (`gym-config.ts`, `pricing.tsx`, `scroll-story.tsx`).
    - Month/months pluralisation is written about eight times.
    - HTTPS URL sanitising is written three times (`location.tsx`, `scroll-story.tsx`, `footer.tsx`).
    - The `NODE_ENV !== 'production'` preview check is repeated in six places.
    - Template filling mixes a string replacer (`planMessage`, `trialMessage`) with a function replacer (others). A string replacer treats `$&` and `$1` in values as special.
19. **CSS leftovers:**
    - Unused classes: `checkpoint-status`, `gallery-grid`, `hero-media`, `location-summary`, `plan-total`, `trial-notice`, `closing-art`, plus the ribbon, cursor and toggle classes from item 2.
    - `.checkpoint` is declared twice.
    - Eight near-identical `body:has(.X :focus) .sticky-whatsapp` rules could be one selector list.
20. **`sharp` isn't declared.** `scripts/optimize-backgrounds.mjs` imports it, but it isn't in `devDependencies`. It only works because of Next's optional dependency.
21. **Inert story panels repeat the hidden state.** They set both `inert` and `aria-hidden` (`story-stage.tsx:134-135`), and `inert` already implies `aria-hidden`.

## Suggested order

Items 1–5 first; they are correctness and policy issues. Then items 6–10 for performance. Items 16–19 can be one cleanup pass once you decide whether to restore or delete the ribbon stack.
