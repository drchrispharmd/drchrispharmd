# Design Brief

## Direction

Carmel Drug Store — pharmacy refill and transfer request app for patients of all ages with approachable, trustworthy healthcare interface.

## Tone

Refined minimalism with warmth. Professional but human-centric healthcare design that builds patient confidence through clarity and accessibility.

## Differentiation

Accessible form-first layout with integrated printable QR code, pharmacy branding subtle, patient data feels inherently safe.

## Color Palette

| Token      | OKLCH              | Role                         |
| ---------- | ------------------ | ---------------------------- |
| background | 0.98 0.008 75      | Warm cream main surface      |
| foreground | 0.18 0.015 75      | Warm dark text               |
| card       | 1.0 0.004 75       | Pure white card surfaces     |
| primary    | 0.42 0.14 240      | Trust blue CTAs              |
| accent     | 0.60 0.15 170      | Secondary actions (teal)     |
| muted      | 0.94 0.01 75       | Secondary text + dividers    |

## Typography

- Display: Space Grotesk — modern, approachable headings for patient confidence
- Body: DM Sans — warm, accessible body and form labels
- Scale: hero `text-4xl md:text-5xl font-bold tracking-tight`, h2 `text-2xl font-semibold`, label `text-sm font-medium`, body `text-base`

## Elevation & Depth

Soft elevated shadows on cards and interactive elements. No aggressive depth — healthcare needs visual calm, not complexity.

## Structural Zones

| Zone    | Background       | Border                  | Notes                                 |
| ------- | ---------------- | ----------------------- | ------------------------------------- |
| Header  | bg-card border-b | border-border subtle    | Pharmacy branding, minimal chrome     |
| Content | bg-background    | —                       | Main form area, spacious rhythm       |
| Footer  | bg-muted/20      | border-t border-border  | Secondary actions, legal links        |

## Spacing & Rhythm

Spacious layout with 2rem gaps between major sections, 1.5rem between form groups, rounded corners (6-8px) for approachability, light borders for visual calm.

## Component Patterns

- Buttons: Rounded (`rounded-lg`), primary blue with white text, hover darken, secondary accent for less-prominent actions
- Cards: `rounded-lg`, `bg-card`, soft elevated shadow, borders subtle
- Form fields: `rounded-md`, `bg-input`, `border-border`, focus ring primary blue
- QR code: `rounded-lg`, printable frame, centered, prominent white card surface

## Motion

- Entrance: Subtle fade-in on page load (200ms)
- Hover: Button color shift + shadow lift on interactive elements (150ms)
- Decorative: None — healthcare apps prioritize clarity over animation

## Constraints

- Light mode only — healthcare builds trust through clarity
- No dark mode toggle
- Mobile-first responsive (sm: 640px, md: 768px, lg: 1024px)
- Print-friendly QR code section
- WCAG AA+ contrast maintained across all text-on-background combinations

## Signature Detail

Printable QR code section with prominent white card surface and soft shadow — bridges digital patient experience with physical pharmacy touchpoint.
