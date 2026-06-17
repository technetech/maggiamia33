---
name: Whimsical Wonders
colors:
  surface: '#f8f9ff'
  surface-dim: '#d7dae4'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3fd'
  surface-container: '#ebeef8'
  surface-container-high: '#e5e8f2'
  surface-container-highest: '#dfe2ec'
  on-surface: '#181c23'
  on-surface-variant: '#544243'
  inverse-surface: '#2c3138'
  inverse-on-surface: '#edf0fa'
  outline: '#877273'
  outline-variant: '#d9c1c1'
  surface-tint: '#96454c'
  primary: '#96454c'
  on-primary: '#ffffff'
  primary-container: '#f49097'
  on-primary-container: '#702730'
  inverse-primary: '#ffb2b6'
  secondary: '#754f8a'
  on-secondary: '#ffffff'
  secondary-container: '#e9bcfe'
  on-secondary-container: '#6d4781'
  tertiary: '#006b5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#39c0ad'
  on-tertiary-container: '#004941'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdadb'
  primary-fixed-dim: '#ffb2b6'
  on-primary-fixed: '#3f020e'
  on-primary-fixed-variant: '#792e36'
  secondary-fixed: '#f5d9ff'
  secondary-fixed-dim: '#e3b6f8'
  on-secondary-fixed: '#2d0841'
  on-secondary-fixed-variant: '#5c3870'
  tertiary-fixed: '#7af7e2'
  tertiary-fixed-dim: '#5adbc6'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005047'
  background: '#f8f9ff'
  on-background: '#181c23'
  surface-variant: '#dfe2ec'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Quicksand
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 30px
  body-md:
    fontFamily: Quicksand
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
  label-bold:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '800'
    lineHeight: 20px
    letterSpacing: 0.05em
  story-text:
    fontFamily: Quicksand
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

This design system is crafted to evoke a sense of wonder, safety, and joy for a children's story application. The brand personality is **magical and friendly**, striking a balance between high-energy playfulness for kids and trustworthy legibility for parents. 

The aesthetic leans into a **Modern Soft-Tactile** style, utilizing a "cloud-like" visual language. This involves generous whitespace, organic rounded shapes, and a multi-pastel palette that feels light and airy. The goal is to make every interaction feel like a gentle "squish" or a soft bounce, reducing visual friction and encouraging exploration through a delightful, non-intimidating interface.

## Colors

The color palette is derived from a dreamlike sunset, focusing on high-vibrancy pastels that pass accessibility standards for large text. 

- **Cotton Candy (Primary):** Used for primary actions, progress indicators, and celebratory moments.
- **Mauve (Secondary):** Used for secondary navigation, category filtering, and decorative accents.
- **Turquoise (Tertiary):** Reserved for success states, active toggles, and "Read Now" calls to action.
- **Banana Cream (Accent):** A "sparkle" color used sparingly for highlighting special features, achievements, or star ratings.
- **Ghost White (Background):** The primary canvas color, providing a soft, off-white base that is easier on young eyes than pure white.
- **Deep Navy/Slate (#4A4E69):** Used for body text to ensure high contrast against the pastel backgrounds without being as harsh as pure black.

## Typography

The typography system prioritizes friendliness and high readability. **Plus Jakarta Sans** provides a modern, geometric structure for headlines, while **Quicksand** brings a soft, rounded warmth to body text that mimics the shapes found in children’s books.

For the core reading experience, a specific `story-text` role is defined with increased line height and font size to assist early readers. All labels use **Nunito Sans** in a heavier weight to ensure functional UI elements remain distinct from narrative content.

## Layout & Spacing

This design system utilizes a **Fluid Grid** with generous inner padding to create a "breathable" interface. 

- **Mobile:** A 4-column grid with 16px side margins. Elements often stack vertically to maintain large tap targets (minimum 48x48px).
- **Tablet/Desktop:** A 12-column grid with a maximum content width of 1200px. Content is centered with large gutters to prevent "information overload."

The spacing rhythm is based on an 8px scale. For a magical feel, avoid tight clusters; use `lg` and `xl` spacing to separate major sections, giving the illustrations room to shine.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and **Tonal Layering** rather than harsh lines.

1.  **Low Elevation (Cards):** Use a soft, diffused shadow tinted with the primary color (e.g., `rgba(244, 144, 151, 0.15)`) with a high blur radius (16px) and 0px spread.
2.  **High Elevation (Floating Action Buttons/Modals):** A secondary shadow layer is added to suggest "float." Shadows should feel "puffy" and soft, never sharp.
3.  **Tonal Layers:** Deeply nested elements use a slightly darker or more saturated version of the background color rather than a shadow to indicate they are "pressed" or "inset."

## Shapes

The shape language is strictly **Pill-shaped and Organic**. There are no sharp corners in this design system.

Standard containers use `rounded-lg` (2rem), while buttons and interactive chips use the full `rounded-pill` (3rem+) treatment. This mimics the safe, rounded edges of physical toys and creates a friendly, approachable tactile language.

## Components

### Buttons & Interaction
- **Primary Buttons:** High-saturation Cotton Candy background with white text. Apply a subtle "lift" on hover and a "squish" (scale 0.95) on active click.
- **Ghost Buttons:** Transparent background with a 2px Turquoise border and Turquoise text.

### Cards & Containers
- Cards should have a white background with a 1px soft Mauve border or a soft primary-tinted shadow.
- Imagery within cards should always have at least a `1rem` corner radius.

### Whimsical Icons
- Icons must be "thick-lined" (2pt minimum) with rounded end-caps.
- Use a dual-tone approach where the main icon is one color and a small "sparkle" or "dot" is in the Banana Cream accent color.

### Input Fields
- Use large, rounded text fields with Ghost White backgrounds.
- Focus states should be indicated by a thick 3px Turquoise glow rather than a standard line.

### Progress & Feedback
- Progress bars should be thick (12px+) and pill-shaped, using a gradient from Mauve to Turquoise to signify "magic filling up" as the child reads.