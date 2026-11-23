# Responsive improvements

This update keeps the existing color palette, typography, theme switching, content, and animation style.

## Updated areas

- Header: added a compact mobile/tablet navigation menu; desktop navigation appears at `lg` and above.
- Hero: changed to a single-column layout until `lg`, made heading and spacing fluid, and constrained the code window to its container.
- Code window: added responsive padding and font sizing, plus horizontal scrolling for long code lines inside the window.
- About: kept the profile and biography stacked until `lg`; made the profile image, chips, and four information cards adapt to narrow screens.
- Skills: changed to explicit 1 / 2 / 4-column layouts at mobile / tablet / wide desktop sizes.
- Projects: changed to 1 / 2 / 3-column layouts and added `min-w-0` / wrapping safeguards for long content.
- Experience: improved timeline spacing and made the details column flexible at tablet and desktop widths.
- Contact: made the form full-width within its container and kept fields stacked on mobile.
- Footer: stacks cleanly on small screens and wraps links safely.
- Global CSS: prevents accidental horizontal page scrolling and respects reduced-motion preferences.

## Suggested manual viewport checks

- 320 × 640 (small mobile)
- 375 × 812 (standard mobile)
- 430 × 932 (large mobile)
- 768 × 1024 (tablet portrait)
- 1024 × 768 (tablet landscape / small laptop)
- 1280 × 800 (desktop)
- 1440 × 900 and 1920 × 1080 (wide desktop)

## Validation

- ESLint: passed.
- TypeScript (`tsc --noEmit`): passed.
- Next.js production build: could not complete in this environment because Next.js attempted to download its Linux SWC binary from npm and network DNS was unavailable. Run `npm run build` locally after installing dependencies for a full production build check.
