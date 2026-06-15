---
name: Digital Sovereignty Editorial
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#37393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#ffb3b2'
  on-secondary: '#680012'
  secondary-container: '#ff525c'
  on-secondary-container: '#5b000f'
  tertiary: '#f8f5f5'
  on-tertiary: '#313030'
  tertiary-container: '#dcd9d8'
  on-tertiary-container: '#5f5e5e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#ffdad8'
  secondary-fixed-dim: '#ffb3b2'
  on-secondary-fixed: '#410008'
  on-secondary-fixed-variant: '#92001e'
  tertiary-fixed: '#e5e2e1'
  tertiary-fixed-dim: '#c8c6c5'
  on-tertiary-fixed: '#1c1b1b'
  on-tertiary-fixed-variant: '#474746'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-xl:
    fontFamily: anybody
    fontSize: 80px
    fontWeight: '800'
    lineHeight: '1.0'
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: anybody
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: anybody
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: anybody
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: hankenGrotesk
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: hankenGrotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  data-mono:
    fontFamily: jetbrainsMono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-caps:
    fontFamily: jetbrainsMono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
spacing:
  unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

The design system is built for a high-impact digital editorial focusing on the intersection of Gen Z activism and national pride. The visual narrative centers on the "Digital Battlefield" concept—a space where information, culture, and identity are defended.

The style is a fusion of **Modern Brutalism** and **Cyber-Editorial**. It utilizes high-contrast interfaces, raw textures, and aggressive typographic hierarchies to command attention. It is "slightly gritty," incorporating subtle grain and digital artifacts to mirror the complexity of the online landscape, yet remains "grounded" through structured grids and professional-grade layouts. The emotional response should be one of urgency, empowerment, and technological sophistication.

## Colors

The palette is optimized for a dark-mode-first experience, emphasizing the "Digital Battlefield" atmosphere. 

- **Background & Deep Tones:** The core environment uses a near-black (#050505) to provide maximum depth, with a tertiary dark gray (#1A1A1A) for card containers and structural depth.
- **Digital Blue (Primary):** A high-vibrancy electric cyan used for primary actions, data visualizations, and highlighting key insights.
- **Neon Accents:** An aggressive red-pink used sparingly for alerts, critical "battlefield" notes, and interactive states to represent energy and friction.
- **Readability:** Content is delivered in pure white or high-off-white to ensure maximum legibility against the dark, gritty background.

## Typography

Typography is the primary driver of the "Impactful Editorial" feel. 

- **Headlines:** Uses `anybody` for its variable weight and expressive, aggressive character. Headlines should be tightly tracked with minimal line height to create a "wall of text" impact in hero sections.
- **Body:** `hankenGrotesk` provides a sharp, contemporary sans-serif feel that balances the aggression of the headlines with high readability for long-form editorial content.
- **Data & Metadata:** `jetbrainsMono` is used for all "Digital Battlefield" statistics, timestamps, and technical data points, reinforcing the cyber-tech aesthetic.

## Layout & Spacing

This design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile. 

- **Grid Logic:** Alignment should feel intentional and slightly rigid, mimicking a command-center interface. Content blocks often span 6 or 8 columns to allow for generous "asymmetric" whitespace.
- **Rhythm:** Spacing follows a 4px base unit. Editorial long-form sections use a wide `section-gap` to provide breathing room between dense data blocks. 
- **The "Digital Border":** Use thin, 1px cyan or dark gray lines to separate sections instead of relying solely on whitespace, reinforcing the structural "grid" of the battlefield.

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** and **High-Contrast Outlines** rather than traditional soft shadows.

- **Surface Tiers:** The base level is #050505. Elevated elements (cards, code blocks) sit on #1A1A1A.
- **Glow Effects:** Instead of shadows, use "Digital Glows"—subtle, low-opacity primary color (cyan) outer blurs on active elements or key data points to simulate light emitting from a screen.
- **Hard Borders:** Use 1px or 2px solid borders for interactive components. Active states should trigger a color shift in the border (e.g., from dark gray to neon cyan).
- **Overlays:** Utilize "Scanline" textures or very light noise overlays on large background areas to maintain the gritty digital texture.

## Shapes

The shape language is **Sharp (0)**. 

To maintain the brutalist and "Digital Battlefield" aesthetic, avoid rounded corners entirely. Every button, card, and input field must have 0px radius. This creates a more aggressive, technical, and precise feel. For specific decorative elements (like tags or "Live" indicators), use 45-degree clipped corners (chamfered edges) to further the futuristic/military UI motif.

## Components

- **Buttons:** Rectangular, sharp edges. Primary buttons have a solid cyan background with black text. Secondary buttons are "ghost" style with cyan 1px borders.
- **Editorial Cards:** Flat surfaces with #1A1A1A background. Header areas within cards use the mono-spaced font for categories (e.g., [DATA_LOG // 01]).
- **Input Fields:** Bottom-border only or full 1px border. Focus state turns the border to primary cyan with a faint inner glow.
- **Data Chips:** Small, rectangular containers with mono-spaced text. Use a secondary neon-red color for high-alert data points.
- **Interactive Lists:** Items separated by 1px horizontal lines. Hovering over a list item should change the background to a very low-opacity cyan tint and move the text 8px to the right (animated transition).
- **Progress Bars:** Thin, pixel-style bars for "threat levels" or article read-progress, utilizing the neon primary color.