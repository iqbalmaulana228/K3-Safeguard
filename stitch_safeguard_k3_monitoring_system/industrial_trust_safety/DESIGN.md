---
name: Industrial Trust & Safety
colors:
  surface: '#f4faff'
  surface-dim: '#cfdce4'
  surface-bright: '#f4faff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#e9f6fd'
  surface-container: '#e3f0f8'
  surface-container-high: '#ddeaf2'
  surface-container-highest: '#d7e4ec'
  on-surface: '#111d23'
  on-surface-variant: '#574235'
  inverse-surface: '#263238'
  inverse-on-surface: '#e6f3fb'
  outline: '#8b7263'
  outline-variant: '#dec1af'
  surface-tint: '#964900'
  primary: '#964900'
  on-primary: '#ffffff'
  primary-container: '#f57c00'
  on-primary-container: '#572800'
  inverse-primary: '#ffb786'
  secondary: '#4c56af'
  on-secondary: '#ffffff'
  secondary-container: '#959efd'
  on-secondary-container: '#27308a'
  tertiary: '#4c616c'
  on-tertiary: '#ffffff'
  tertiary-container: '#8ba1ac'
  on-tertiary-container: '#233841'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc6'
  primary-fixed-dim: '#ffb786'
  on-primary-fixed: '#311300'
  on-primary-fixed-variant: '#723600'
  secondary-fixed: '#e0e0ff'
  secondary-fixed-dim: '#bdc2ff'
  on-secondary-fixed: '#000767'
  on-secondary-fixed-variant: '#343d96'
  tertiary-fixed: '#cfe6f2'
  tertiary-fixed-dim: '#b4cad6'
  on-tertiary-fixed: '#071e27'
  on-tertiary-fixed-variant: '#354a53'
  background: '#f4faff'
  on-background: '#111d23'
  surface-variant: '#d7e4ec'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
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
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 24px
  margin: 32px
---

## Brand & Style

This design system is built on the pillars of **Precision, Reliability, and Urgency**. It is designed for OSH professionals who require immediate clarity and high-trust data visualization in both controlled office environments and high-stress field conditions.

The aesthetic follows a **Modern Industrial** movement. It strips away unnecessary decorative elements in favor of structural integrity and functional clarity. The interface should feel like a piece of high-end industrial equipment: robust, dependable, and authoritative. By utilizing a "Systematic Minimalism" approach, we ensure that the most critical safety information—alerts, compliance scores, and hazard reports—takes visual precedence over the UI chrome.

## Colors

The palette is rooted in industry-standard safety signals. **Safety Orange** is utilized exclusively for primary actions and critical interactive elements to mirror physical safety equipment. **Deep Navy** provides a grounded, authoritative foundation for navigation and headers, instilling a sense of institutional trust.

Neutral tones are biased toward "Cool Greys" and "Slate" to maintain a clean, technical atmosphere. Status colors (Danger, Warning, Success) are calibrated for high accessibility, ensuring they remain distinguishable even under varied screen brightness levels common in outdoor field inspections.

## Typography

The design system employs **Inter** for its exceptional legibility and systematic character. In an OSH context, reading data quickly and accurately is a safety requirement. 

- **Headlines:** Use tight letter spacing and heavy weights to create a sense of hierarchy and urgency.
- **Labels:** Small labels are set in uppercase with medium weights to differentiate "metadata" from "content."
- **Body:** Generous line heights are maintained for body copy to prevent visual fatigue during long research sessions or data entry.

## Layout & Spacing

This design system utilizes an **8px linear grid system** to ensure mathematical consistency across all components. 

- **Desktop:** A 12-column fluid grid is used for management dashboards, allowing for complex data density. Sidebars are fixed at 280px to provide a consistent navigation anchor.
- **Mobile:** Layouts collapse to a single-column view with 16px side margins. Touch targets are strictly maintained at a minimum of 44x44px to accommodate users wearing protective gloves or operating in transit.
- **Rhythm:** Vertical spacing between cards and sections should prioritize "Functional Grouping," using larger gaps (lg/xl) to separate distinct data modules.

## Elevation & Depth

To maintain an industrial feel, the design system avoids heavy shadows or whimsical blurs. Instead, it uses **Tonal Layers** and **Structural Outlines**.

1.  **Base Surface:** The main background uses a slightly off-white/grey tone to reduce eye strain.
2.  **Raised Containers:** Cards and data modules use white backgrounds with a subtle 1px border (#E0E4E8). 
3.  **Active Elevation:** Only critical interactive elements (like modals or floating action buttons for reporting) utilize a shadow. These shadows are "Technical Shadows": low-blur, 10-15% opacity, focused on defining the object's boundary rather than creating a "soft" feel.
4.  **Recessed Wells:** Used for data tables and input fields to suggest they are "containers" for information entry.

## Shapes

The shape language is **Soft (0.25rem)**. This "technical radius" provides a professional finish that is more approachable than sharp corners but avoids the playfulness of fully rounded UI.

- **Buttons & Inputs:** Use the standard 4px (0.25rem) radius.
- **Large Cards:** May utilize an 8px (0.5rem) radius to define major content areas.
- **Status Badges:** Use a pill-shape (full round) to distinguish them from interactive buttons, ensuring they are clearly seen as indicators rather than triggers.

## Components

### Buttons
- **Primary:** Solid Safety Orange with white text. High-contrast, bold weight.
- **Secondary:** Deep Navy outline with Navy text. Used for auxiliary actions.
- **Danger:** Solid Red, reserved exclusively for irreversible actions or emergency reporting.

### Data Tables
Tables are the heart of the research application. They feature:
- Sticky headers for long scrolls.
- Alternating row stripes (zebra striping) for readability.
- Compact padding options for high-density data management.
- Vertical "High-Priority" indicator bars on the left edge of rows containing critical hazards.

### Notification Badges
Badges are used to signal urgency. They utilize the status color palette (Red, Yellow, Green) and are always paired with a clear icon (e.g., an exclamation triangle for warnings) to ensure accessibility for color-blind users.

### Input Fields
Field labels are always visible (never hidden as placeholders). Active states use a 2px Deep Navy border to provide clear focus, essential for field data entry where screen glare may be present.

### Field Reporting Cards
Mobile-optimized cards that feature large tap areas for "Pass/Fail" or "Safe/Unsafe" checks, designed for rapid-fire field inspections.