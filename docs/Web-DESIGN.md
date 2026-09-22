---
version: "saumawedding-green-cream-2026-09-20"
name: "SaumaWedding — Platform Undangan Digital Pernikahan"
description: "SaumaWedding is a premium Indonesian wedding invitation platform with integrated RSVP management, wedding planner, virtual photobooth, and AI-powered assistant. Designed for couples planning their wedding with an elegant, warm, and modern interface."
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
  success: "#22C55E"
  warning: "#F59E0B"
  danger: "#EF4444"
  info: "#3B82F6"
  sidebar-bg: "#0F1A12"
  sidebar-hover: "#1A2E1F"
  sidebar-active: "#2D5A3D"
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: "clamp(1.875rem, 4vw, 2.375rem)"
    fontWeight: 600
    lineHeight: "1.18"
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Playfair Display"
    fontSize: "clamp(1.375rem, 2.5vw, 1.625rem)"
    fontWeight: 600
    lineHeight: "1.25"
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: "1.35"
  body-md:
    fontFamily: "Inter"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "1.6"
  body-sm:
    fontFamily: "Inter"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "1.5"
  overline:
    fontFamily: "Inter"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: "1.2"
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  metric:
    fontFamily: "Playfair Display"
    fontSize: "clamp(1.5rem, 3vw, 1.875rem)"
    fontWeight: 600
    lineHeight: "1.2"
  accent-script:
    fontFamily: "Great Vibes"
    usage: "Couple names, romantic headings on invitation pages only"
  display-caps:
    fontFamily: "Cinzel"
    usage: "Decorative caps on public invitation pages only"
spacing:
  base: "8px"
  gap: "16px"
  card-padding: "20px"
  section-padding: "24px"
rounded:
  card: "16px"
  control: "12px"
  pill: "9999px"
components:
  card:
    background: "var(--color-surface)"
    border: "1px solid var(--color-border-light)"
    shadow: "0 1px 3px rgba(15,23,42,0.05), 0 4px 12px -2px rgba(15,23,42,0.04)"
    radius: "16px (rounded-2xl)"
  button-primary:
    background: "bg-gradient-to-r from-primary to-primary-dark"
    text: "white"
    radius: "12px (rounded-xl)"
    shadow: "shadow-lg shadow-primary/20"
  button-secondary:
    background: "var(--color-surface)"
    border: "1px solid var(--color-border)"
    text: "var(--color-charcoal)"
    radius: "12px (rounded-xl)"
  badge:
    radius: "9999px (rounded-full)"
    fontSize: "11px"
    fontWeight: 600
  sidebar:
    background: "var(--color-sidebar-bg)"
    itemRadius: "12px (rounded-xl)"
    fontSize: "12px"
---
# SaumaWedding — Platform Undangan Digital Pernikahan

## Overview
SaumaWedding is a premium Indonesian wedding invitation SaaS platform. The design language combines forest-green warmth with cream/slate neutrals to convey elegance, trust, and celebration. The interface serves two audiences: couples planning their wedding (client dashboard) and platform administrators.

## Colors
Anchor the palette in primary `#2D5A3D` (forest green), with `#B45309` warm amber as secondary accent, and `#D4AF37` gold for premium highlights. Background uses `#F1F3F6` (cool cream), surfaces are `#FFFFFF`, and text uses the Slate scale (`#0F172A` → `#64748B`) for clear hierarchy.

**Dark mode** inverts to deep forest backgrounds (`#0B120E`, `#121C16`) with `#D4AF37` gold accents and lightened text (`#F1F5F2`).

## Typography
Use **Playfair Display** for display headings and section titles. Use **Inter** for all body text, labels, buttons, and UI elements. **Great Vibes** is reserved for couple names and romantic script on public invitation pages only. **Cinzel** is used sparingly for decorative uppercase on invitation covers.

Apply the typography scale consistently via CSS utility classes: `.type-display`, `.type-title`, `.type-headline`, `.type-body`, `.type-body-sm`, `.type-overline`, `.type-metric`, `.type-badge`, `.type-btn`.

## Layout
Card-based dashboard with `16px` border radius, `20-24px` internal padding, and `16px` gap between cards. Section padding is `24px` in the content area. Maximum content width is `65ch` for body text readability. Use `rounded-xl` (12px) for controls/buttons, `rounded-2xl` (16px) for cards.

## Components
Cards use white surface with subtle border (`border-light`) and minimal shadow. Buttons use gradient fill for primary, outline for secondary. Badges are pill-shaped with semantic colors. Sidebar is dark forest-green with green-tinted hover/active states.

## Motion
Subtle entrance animations only: `fade-up` (0.6s), `fade-in` (0.4s), `scale-in` (0.3s). Card hover lifts 4px with shadow expansion. No infinite animations except for loading states and the music visualizer on invitation pages.

## Guardrails
- Do not use arbitrary font-family declarations; use the defined `--font-heading`, `--font-body`, `--font-accent` tokens.
- Do not hardcode hex colors; always reference CSS custom properties.
- Do not mix border-radius sizes within the same component group.
- Typography classes (`.type-*`) are the source of truth for text styling in the admin/dashboard UI.
- Keep the dashboard content focused — avoid duplicating navigation in content areas.