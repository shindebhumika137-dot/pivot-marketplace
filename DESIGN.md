# Design Brief: Pivot Student Marketplace

## Tone & Positioning
Editorial marketplace aesthetic: trustworthy, accessible, anti-corporate. Condition badges (Sparkling/Well-Loved/Battle-Scarred) drive storytelling. Verified badge ensures authenticity.

## Color Palette
| Token | Light | Dark | Purpose |
|-------|-------|------|----------|
| Primary | oklch(0.32 0.15 270) | oklch(0.85 0.08 270) | Navigation, CTAs, structure |
| Accent (Teal) | oklch(0.63 0.152 170) | oklch(0.66 0.16 170) | Verified badges, highlights, active states |
| Destructive | oklch(0.55 0.22 25) | oklch(0.65 0.19 22) | Warnings, deletions |
| Success | oklch(0.92 0.06 70) | — | Sparkling condition badge |
| Warning | oklch(0.88 0.08 40) | — | Well-Loved condition badge |
| Error | oklch(0.85 0.06 20) | — | Battle-Scarred condition badge |
| Neutral | oklch(0.93 0.02 0) / oklch(0.25 0.01 270) | — | Borders, dividers, secondary text |

## Typography
Display: GeneralSans (bold, modern, geometric). Body: GeneralSans (readable, accessible). Mono: GeistMono (price, secondary info, code).

## Elevation & Depth
- Cards: shadow-card (4px, 0.08 opacity)
- Elevated modals: shadow-elevated (8px, 0.12 opacity)
- Subtle borders: 1px border-border
- Bento cells: 12px+ radius, card shadow, smooth transitions

## Structural Zones
| Zone | Background | Border | Purpose |
|------|------------|--------|----------|
| Header/Search | bg-card | border-b | Search bar, navigation |
| Main Feed | bg-background | none | Bento grid, product listings |
| Product Card | bg-card | border | Image, title, price, condition badge, verified badge |
| Detail Page | bg-background + bg-card | border-b | Image gallery, info, tabs |
| Footer | bg-muted | border-t | Legal, metadata |

## Spacing & Rhythm
Mobile: 16px gaps, 4px corner radius. Tablet: 24px gaps, 8px radius. Desktop: 32px gaps, 12px+ radius. Bento cells scale 1→2→4 columns responsively.

## Component Patterns
- `.bento-cell`: Rounded card with shadow, border, smooth transitions
- `.badge-verified`: Teal pill, inline-flex, 6px font weight
- `.badge-condition`: Muted background with semantic colors (Sparkling=green, Well-Loved=warm, Battle-Scarred=cool)
- Branch filter pills: Primary outline, accent fill when active
- Product image gallery: Rounded corners, aspect-ratio 1:1, swipeable on mobile

## Motion
Fade-in (200ms), slide-up (300ms), pulse-soft on hover. No bouncy animations. Smooth cubic-bezier(0.4, 0, 0.2, 1) transitions.

## Constraints
Mobile-first responsive. Dark mode supported. WCAG AA+ contrast. Touch-friendly (48px min height). No heavy animations in feeds. Condition badges are semantic, not decorative.

## Signature Detail
Condition badges as micro-stories: Sparkling (new), Well-Loved (used, cared for), Battle-Scarred (heavily used, character). Verified badge anchors trust. Bento grid creates discoverable zones, not infinite scroll.
