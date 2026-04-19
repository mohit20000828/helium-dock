# Helium Dock — Design Brief

## Purpose & Tone
Music learning platform blending Indian classical warmth with modern digital clarity. Refined, accessible, inspiring — dark primary theme with deep indigo/golden amber palette.

## Color Palette
| Role | Light | Dark |
|------|-------|------|
| Background | `0.97 0.005 280` (cool near-white) | `0.10 0.02 272` (deep indigo-black) |
| Foreground | `0.14 0.02 272` | `0.93 0.01 272` |
| Primary | `0.38 0.16 272` (rich indigo) | `0.68 0.18 272` (vivid indigo) |
| Accent | `0.72 0.14 52` (golden amber) | `0.74 0.15 52` (golden amber) |
| Muted | `0.91 0.01 272` | `0.20 0.025 272` |
| Border | `0.86 0.02 272` | `0.23 0.03 272` |

## Typography
- Display: Space Grotesk 700 — headlines, CTAs, instrument names
- Body: DM Sans 400–500 — descriptions, lessons, prose
- Mono: JetBrains Mono — note labels, data
- Scale: 9px/12px/14px/16px/20px/28px/36px/72px hero

## Structural Zones
| Zone | Treatment |
|------|-----------|
| Navbar | bg-card + border-b + shadow-subtle on scroll |
| Hero | hero image + overlay + gradient-hero-bg |
| Alt sections | bg-muted/30 + border-y |
| Content sections | bg-background |
| Footer | bg-card + border-t |
| Instrument player | bg-background, fullscreen layout |

## Motion
- Entrance: fade+slide-up (whileInView, once:true), stagger 0.06–0.1s
- Hero: fade+slide-up 0.7s on mount
- Keys: scale-95 active + shadow-pad-press
- Demo note badge: animate-pulse-accent
- Landscape prompt icon: animate-float
- Tanpura strings: animate-pulse on active

## Gradients
- gradient-hero-bg: deep indigo to near-black on hero
- gradient-primary-bg: indigo gradient on CTA buttons, icon badges
- gradient-accent-bg: amber gradient on team avatars
- text-gradient-primary / text-gradient-accent: accent text spans in headings

## Assets
- Hero: /assets/generated/hero-music-bg.dim_1600x900.jpg
- Logo: Geometric sound waves + H motif SVG (minimalist tech-music fusion)
- Navbar logo: 32px height, gradient-primary + gradient-accent, responsive
- Hero badge: 128px+ with wordmark, full visual presence
- Fonts: SpaceGrotesk.woff2, DMSans.woff2, JetBrainsMono.woff2
- Icons: Lucide (outline, 16–24px)

## Logo Design System
| Element | Style | Purpose |
|---------|-------|---------|
| H letterform | Geometric, gradient-primary | Core brand identifier |
| Sound waves | Curved paths, gradient-accent | Music + audio playback metaphor |
| Crossbar | Gradient-accent accent | Frequency/bridge concept |
| Scale range | 24px–128px+ fluid | Navbar to hero badge responsiveness |
| Animation | wave-pulse 3s infinite | Subtle motion, active state suggestion |


