---
name: Liquid Forest
colors:
  surface: '#10150a'
  surface-dim: '#10150a'
  surface-bright: '#363b2e'
  surface-container-lowest: '#0b1006'
  surface-container-low: '#181d12'
  surface-container: '#1c2116'
  surface-container-high: '#272c20'
  surface-container-highest: '#32362a'
  on-surface: '#e0e5d2'
  on-surface-variant: '#c1cab0'
  inverse-surface: '#e0e5d2'
  inverse-on-surface: '#2d3226'
  outline: '#8b947d'
  outline-variant: '#424936'
  surface-tint: '#91db2a'
  primary: '#9ee939'
  on-primary: '#1f3700'
  primary-container: '#84cc16'
  on-primary-container: '#315200'
  inverse-primary: '#416900'
  secondary: '#b3d17a'
  on-secondary: '#243600'
  secondary-container: '#385005'
  on-secondary-container: '#a5c36d'
  tertiary: '#ffc1f9'
  on-tertiary: '#5a005f'
  tertiary-container: '#ff90fd'
  on-tertiary-container: '#7d1883'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#acf847'
  primary-fixed-dim: '#91db2a'
  on-primary-fixed: '#102000'
  on-primary-fixed-variant: '#304f00'
  secondary-fixed: '#ceee93'
  secondary-fixed-dim: '#b3d17a'
  on-secondary-fixed: '#131f00'
  on-secondary-fixed-variant: '#364e03'
  tertiary-fixed: '#ffd6f8'
  tertiary-fixed-dim: '#ffa9fa'
  on-tertiary-fixed: '#37003b'
  on-tertiary-fixed-variant: '#7b1480'
  background: '#10150a'
  on-background: '#e0e5d2'
  surface-variant: '#32362a'
typography:
  headline-xl:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 32px
  gutter: 24px
  section-gap: 48px
  glass-padding: 24px
---

## Brand & Style
The design system is a premium, sustainability-focused interface designed for government-level project tracking. It merges the stability of environmental stewardship with the clarity of modern technology.

The aesthetic utilizes **Glassmorphism** heavily, creating a sense of "Liquid Glass" suspended over deep natural depths. This approach transforms a dense data environment into a breathable, high-end experience that evokes transparency, forward-thinking, and ecological responsibility. The target audience includes high-level stakeholders and project managers who require professional tools that feel both authoritative and cutting-edge.

## Colors
The palette is rooted in the "Forest" motif, utilizing deep, rich greens to provide a calm, low-strain background for long-term data monitoring.

- **Background:** A solid, immersive deep forest green (#022c22) serves as the foundation.
- **Primary Accent:** Fresh Lime (#84cc16) is used for high-visibility interactive elements and "active" status indicators.
- **Secondary Accent:** Soft Mint (#d9f99d) provides a gentler contrast for secondary buttons and supportive information.
- **Glass Surfaces:** Semi-transparent layers of Emerald Green (#064e3b) with a 40-60% opacity and a high background blur (20px+) to create the "Liquid" effect.

## Typography
The system employs a dual-font strategy. **Outfit** is used for headlines to provide a modern, geometric, and premium feel. **Inter** is used for body text and data labels to ensure maximum legibility against translucent backgrounds and complex data sets. 

All text should default to White (#ffffff) for primary content or Off-white (#f1f5f9) for secondary content to maintain a high contrast ratio (minimum 4.5:1) against the dark forest green background.

## Layout & Spacing
The layout follows a **fluid grid** model with generous negative space to prevent the UI from feeling "crowded," which is essential for government reporting tools.

- **Grid:** 12-column system for desktop, 4-column for mobile.
- **Margins:** Large 32px or 48px outer margins to create a "floating" effect for the central content glass panels.
- **Rhythm:** An 8px linear scale is used for all internal component spacing. Panels should have a minimum internal padding of 24px to maintain the airy, premium aesthetic.
- **Mobile Adaptation:** On mobile, glass panels should lose their side margins and transition to full-width to maximize screen real estate, while maintaining internal padding.

## Elevation & Depth
Depth is not communicated through traditional drop shadows, but through **Tonal Layers and Glassmorphism**.

1. **Level 0 (Base):** Solid #022c22.
2. **Level 1 (Panels):** Translucent green (#064e3b at 40% opacity) with a `backdrop-filter: blur(24px)`.
3. **Level 2 (Modals/Popovers):** Translucent green (60% opacity) with a 1px solid border at 20% opacity white or lime.
4. **Edge Treatment:** Every glass panel must have a thin, 1px "inner glow" border. Use `rgba(255, 255, 255, 0.1)` for neutral panels and `rgba(132, 204, 22, 0.3)` for active or highlighted panels.

## Shapes
The shape language is organic and soft, reflecting the "Liquid" nature of the design. 

- **Cards & Panels:** Use `rounded-2xl` (1rem) as the standard, scaling up to `rounded-3xl` (1.5rem) for large dashboard containers.
- **Interactive Elements:** Buttons and input fields should use `rounded-lg` (0.5rem) to maintain a slightly more structured feel than the containers they sit in.
- **Status Pills:** Always use pill-shaped (fully rounded) corners to differentiate them from actionable buttons.

## Components
- **Buttons:** 
  - *Primary:* Solid Fresh Lime (#84cc16) with dark forest green text. No shadow, but a subtle lime outer glow on hover.
  - *Secondary:* Ghost style with Soft Mint (#d9f99d) 1px border and text. 
- **Glass Cards:** The primary container for data. Must include `backdrop-filter: blur(20px)` and a subtle 1px border.
- **Input Fields:** Semi-transparent dark green fills with 1px off-white borders. The border should transition to Fresh Lime on focus.
- **Progress Bars:** Use Fresh Lime for the fill and a very dark, desaturated green for the track.
- **Project Chips:** Small, pill-shaped indicators. Use Soft Mint for "In Progress" and white for "Planned," with low-opacity background fills.
- **Status Indicators:** Use circular "pulse" animations for active government projects to emphasize the living, "liquid" nature of the data.