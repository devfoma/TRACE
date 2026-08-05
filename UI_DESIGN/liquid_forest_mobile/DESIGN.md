---
name: Liquid Forest Mobile
colors:
  surface: '#101413'
  surface-dim: '#101413'
  surface-bright: '#353a39'
  surface-container-lowest: '#0a0f0e'
  surface-container-low: '#181c1c'
  surface-container: '#1c2120'
  surface-container-high: '#262b2a'
  surface-container-highest: '#313635'
  on-surface: '#dfe3e1'
  on-surface-variant: '#c4c9ac'
  inverse-surface: '#dfe3e1'
  inverse-on-surface: '#2d3130'
  outline: '#8e9379'
  outline-variant: '#444933'
  surface-tint: '#abd600'
  primary: '#ffffff'
  on-primary: '#283500'
  primary-container: '#c3f400'
  on-primary-container: '#556d00'
  inverse-primary: '#506600'
  secondary: '#adcec0'
  on-secondary: '#18362c'
  secondary-container: '#2f4d42'
  on-secondary-container: '#9bbcaf'
  tertiary: '#ffffff'
  on-tertiary: '#103728'
  tertiary-container: '#c2ecd6'
  on-tertiary-container: '#466c5b'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#c8eadb'
  secondary-fixed-dim: '#adcec0'
  on-secondary-fixed: '#012018'
  on-secondary-fixed-variant: '#2f4d42'
  tertiary-fixed: '#c2ecd6'
  tertiary-fixed-dim: '#a7d0bb'
  on-tertiary-fixed: '#002115'
  on-tertiary-fixed-variant: '#284e3e'
  background: '#101413'
  on-background: '#dfe3e1'
  surface-variant: '#313635'
typography:
  headline-xl:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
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
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  touch-target-min: 44px
  margin-mobile: 20px
  gutter-mobile: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system evolves the "Liquid Glass + Forest" aesthetic for a mobile-first environment. It blends **Glassmorphism** with **Minimalism** to create a deep, immersive experience that feels organic yet technologically advanced.

The personality is tranquil, premium, and highly tactile. It targets users who value high-end aesthetics and environmental themes. The UI uses heavy background blurs and translucent layers to simulate "wet glass" surfaces over a deep, verdant environment. For mobile, the focus shifts to depth through light refraction rather than complex shadows, ensuring the UI feels light and responsive to touch.

## Colors
The palette is rooted in a dark, atmospheric forest environment.

- **Primary (Lime Green):** Used exclusively for high-priority actions, toggles, and critical indicators. It provides a sharp, "bioluminescent" contrast against dark backgrounds.
- **Secondary (Deep Forest):** The primary canvas color, providing a rich, near-black green base that reduces eye strain.
- **Tertiary (Moss Green):** Used for glass container fills and subtle borders to define structure within the dark space.
- **Neutral:** A cool, desaturated off-white used for maximum legibility of body text against the dark forest tones.

Glass layers use a semi-transparent white (10-15% opacity) with a heavy backdrop blur (20px+) to maintain legibility over moving or complex background imagery.

## Typography
The typography system balances the futuristic geometric nature of **Sora** for headlines with the utilitarian clarity of **Inter** for long-form content. 

**JetBrains Mono** is introduced for labels and technical metadata to reinforce the "precision-engineered" aspect of the glass aesthetic. On mobile, line heights are increased slightly to accommodate smaller viewport reading. Headlines use tighter letter-spacing to maintain a "bold" impact even at smaller physical sizes.

## Layout & Spacing
This design system utilizes a **fluid grid** optimized for mobile viewports. 

- **Safe Zones:** All interactive elements must adhere to a minimum hit area of 44x44px.
- **Margins:** A standard 20px outer margin ensures content does not feel "pinched" against device edges.
- **Vertical Rhythm:** A 4px baseline grid governs all spacing. Vertical stacks of 16px (medium) are used between related components, while 32px (large) separates major sections.
- **Glass Padding:** Internal padding within glass containers is increased (min 16px) to prevent text from visually bleeding into the blurred edges of the container.

## Elevation & Depth
Depth is expressed through **Tonal Glass Layers** rather than shadows.

1.  **Base Layer:** The deep forest gradient (#06261D).
2.  **Surface Level:** Semi-transparent glass sheets with a 1px inner highlight on the top edge to simulate light catching on the glass rim.
3.  **Floating Level:** Used for modals and floating action buttons. These use a higher transparency (20%) and a subtle glow using the Primary Lime color (#CCFF00) at 5% opacity to indicate "hover" or "active" states.

Avoid drop shadows on text; use the backdrop blur of the parent container to ensure sufficient contrast.

## Shapes
The shape language is organic but structured. A **Rounded (0.5rem)** base is used for standard inputs and buttons, while larger containers use **rounded-xl (1.5rem)** to mimic the smooth, worn edges of river stones or polished glass.

All interactive icons should be contained within circular or highly rounded containers to emphasize the "liquid" nature of the design.

## Components
- **Buttons:** Primary buttons are solid Lime Green with dark forest text. Secondary buttons are glass-filled with a white 1px border. All buttons must be at least 48px in height for mobile accessibility.
- **Glass Cards:** Feature a `backdrop-filter: blur(24px)` and a subtle linear gradient fill (top-left to bottom-right) from 15% white to 5% white.
- **Inputs:** Fields are dark, semi-transparent wells with a bottom-only border that glows Lime Green when focused.
- **Chips:** Highly rounded (pill-shaped), using tertiary green backgrounds. Active chips use a Primary Lime text color.
- **Navigation:** A fixed bottom navigation bar using the most aggressive glass blur (40px) to ensure it stands out against the scrolling content behind it.
- **Progress Indicators:** Use the Primary Lime color with a slight outer glow to simulate a bioluminescent light strip.