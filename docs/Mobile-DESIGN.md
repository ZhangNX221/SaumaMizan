---
version: "saumawedding-mobile-2026-09-20"
name: "SaumaWedding Mobile UI"
description: "Mobile-optimized design tokens for SaumaWedding. Inherits the core green/cream palette with adjustments for touch targets, thumb zones, and mobile-first typography."
colors:
  primary: "#2D5A3D"
  primary-light: "#3D7A53"
  primary-dark: "#1D3A2D"
  secondary: "#B45309"
  accent: "#8B6914"
  gold: "#D4AF37"
  background: "#F1F3F6"
  surface: "#FFFFFF"
  surface-elevated: "#F8FAFC"
  text-primary: "#0F172A"
  text-secondary: "#334155"
  text-muted: "#64748B"
  border: "#CBD5E1"
  border-light: "#E2E8F0"
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: "clamp(1.5rem, 6vw, 2rem)"
    fontWeight: 600
    lineHeight: "1.2"
  title:
    fontFamily: "Playfair Display"
    fontSize: "clamp(1.25rem, 4vw, 1.5rem)"
    fontWeight: 600
    lineHeight: "1.3"
  body-md:
    fontFamily: "Inter"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "1.6"
    note: "Minimum 15px for readability on mobile, especially for older users"
  body-sm:
    fontFamily: "Inter"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "1.5"
spacing:
  base: "8px"
  gap: "12px"
  card-padding: "16px"
  section-padding: "16px"
  safe-area-bottom: "env(safe-area-inset-bottom)"
rounded:
  card: "16px"
  control: "12px"
  pill: "9999px"
touch:
  min-target: "44px"
  bottom-nav-height: "56px"
  thumb-zone: "Bottom 60% of viewport for primary actions"
components:
  card:
    background: "var(--color-surface)"
    border: "1px solid var(--color-border-light)"
    radius: "16px"
    padding: "16px"
  button-primary:
    minHeight: "44px"
    radius: "12px"
    fontSize: "13px"
  bottom-nav:
    background: "var(--color-surface) with backdrop-blur"
    height: "56px"
    iconSize: "20px"
    labelSize: "10px"
    safeAreaPadding: "env(safe-area-inset-bottom)"
  mobile-drawer:
    width: "288px (w-72)"
    background: "var(--color-sidebar-bg)"
    animation: "slide-in from left"
---
# SaumaWedding Mobile UI

## Overview
Mobile-first design tokens that extend the SaumaWedding web design system. All color and typography tokens inherit from the web system; this file documents mobile-specific adjustments for touch, layout, and responsive behavior.

## Colors
Same as Web-DESIGN.md. No mobile-specific color overrides.

## Typography
Body text minimum is **15px** on mobile for readability (especially important for older family members viewing wedding invitations). Headings use `clamp()` to scale down gracefully. The typography scale classes (`.type-*`) handle responsive sizing automatically.

## Layout
- Card padding reduces to `16px` (from `20-24px` on desktop)
- Section gaps reduce to `12px` (from `16px`)
- Bottom navigation bar is `56px` tall with `safe-area-inset-bottom` padding for iPhones
- Primary actions should be in the **thumb zone** (bottom 60% of screen)
- Mobile drawer is `288px` wide with dark sidebar background

## Touch Targets
All interactive elements must be minimum **44×44px** touch target (per Apple HIG). This includes buttons, checkboxes, links in lists, and action icons.

## Components
- **Bottom Navigation**: 5 items max, icon + label, blur backdrop, fixed at bottom
- **Mobile Cards**: Stack vertically with `divide-y` for list items instead of table rows
- **Mobile Drawer**: Slides in from left with overlay backdrop
- **Guest cards**: Vertically stacked with action buttons in a horizontal row at the bottom

## Guardrails
- Do not place primary CTAs at the top of the screen (unreachable by thumb)
- Do not use `grid-cols-2` for form inputs on screens below 380px
- Always preserve scroll position when returning from sub-pages
- Use `safe-area-pb` class on fixed bottom elements for iPhone compatibility