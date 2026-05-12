# MarkitmySaas — Design Direction

## Reference
Inspired by buildsomethingwonderful.com — bold, clean, editorial feel.

## Typography
- Display: `Playfair Display` (serif) — for hero headline, section titles
- Body: `Poppins` (sans-serif) — for subtext, nav, UI
- Weights: 400, 500, 600, 700
- Scale: hero ~80px, section titles ~48px, body ~17px

## Colors
- Background: `#FFFFFF` (pure white)
- Primary text: `#0D0D0D`
- Accent: `#2563EB` (blue — CTAs, highlights)
- Subtle: `#F5F5F5` (section tints)
- Muted text: `#6B7280`
- Border: `#E5E7EB`

## Layout
- Max-width: 1200px centered
- Generous vertical padding (80–120px per section)
- Asymmetric hero: large centered headline over full-width video
- Whitespace-first; sections breathe

## Style
- Clean nav with logo + single CTA button
- Full-width hero video with overlay headline
- Features as a 3-column grid with icons
- FAQ as accordion
- Minimal footer

## Motion
- Fade + slide-up on scroll for sections (CSS keyframe based, triggered via IntersectionObserver)
- Subtle hover states on cards and buttons
- Video autoplays muted, looped

## Anti-patterns to avoid
- No purple gradients
- No cookie-cutter rounded card grids
- No Inter font
