# Mobile Optimization — AtelierOS Manifestation Dashboard

> **Status:** Proposed · v0.2.0  
> **Theme:** Luminous Depth (Magenta #E84AE8 · Chrome #B0B8C4 · Gold #D4AF37)  
> **Target devices:** iPhone SE (375×667), iPhone 12/13 (390×844), iPhone 14 Pro Max (414×896), iPad mini (768×1024)

---

## 1. Current Issues Assessment

| Issue | Severity | Details |
|-------|----------|---------|
| **Fixed-width sidebar** | 🔴 Critical | `w-56 (224px)` takes >50% of 375px viewport |
| **No hamburger menu** | 🔴 Critical | Navigation totally inaccessible below 768px |
| **Small touch targets** | 🟡 High | `text-xs`, `text-[10px]`, `text-[11px]`; `py-2.5` (<44px HIG) |
| **Grid cramping** | 🟡 High | `grid-cols-2` forces 187px cards on 375px screens |
| **No viewport meta** | 🟡 High | Missing `viewport-fit=cover` for notch devices |
| **No safe-area insets** | 🟡 High | Content hidden behind notch/home indicator on iOS |
| **No lazy loading** | 🟢 Medium | All components render eagerly — heavier bundle |
| **Body scroll with drawer open** | 🟢 Medium | iOS rubber-band scrolls past overlay |

---

## 2. Responsive Sidebar Architecture

### Breakpoint Strategy

| Screen | Width | Sidebar behavior |
|--------|-------|------------------|
| Base (mobile) | <768px | Hidden, off-screen left; opened via hamburger |
| `md` (tablet) | 768px+ | Always visible, static in-flow layout |

### Desktop Flow (`md+`)

```
┌──────────────┬──────────────────────────────────────┐
│   Sidebar    │              Main Content             │
│   (flex      │  ┌─────────────────────────────────┐ │
│    sibling)  │  │ Header (hamburger hidden)       │ │
│   w-56       │  ├─────────────────────────────────┤ │
│              │  │ Stats · Projects · Pipeline ·   │ │
│              │  │ Signals · Rhythm                │ │
│              │  └─────────────────────────────────┘ │
└──────────────┴──────────────────────────────────────┘
```

### Mobile Flow (`<md`)

```
┌─────────────────────────────────────────────────────┐
│ [☰] Manifestation Dashboard               v0.1.0   │
├─────────────────────────────────────────────────────┤
│ Quick Stats  (1-col)                                │
├─────────────────────────────────────────────────────┤
│ Projects · Pipeline · Signals · Rhythm              │
│ (1-col stack)                                       │
└─────────────────────────────────────────────────────┘

   When sidebar opened:
   ┌──────────────┐  ┌────────────────────────────┐
   │   Sidebar    │  │    (backdrop overlay)       │
   │   (fixed     │  │    pointer-events: none     │
   │    overlay)  │  │    bg-void/60 + blur        │
   │   z-40       │  │    z-30                     │
   └──────────────┘  └────────────────────────────┘
```

### Transition Spec

- Sidebar slide: `300ms ease-in-out` (CSS `transition-transform`)
- Backdrop fade: `200ms ease` (CSS `transition-opacity`)
- Hamburger icon morph: `250ms` on span transforms
- Reduced motion: `prefers-reduced-motion` → `transition: none`

---

## 3. Grid System (Mobile-First)

### Quick Stats Grid

| Viewport | Columns | `grid-cols-*` |
|----------|---------|---------------|
| <640px   | 1       | `grid-cols-1` |
| 640–1023 | 2       | `sm:grid-cols-2` |
| 1024+    | 4       | `lg:grid-cols-4` |

### Pipeline + Signals Inner Grid

| Viewport | Columns | `grid-cols-*` |
|----------|---------|---------------|
| <640px   | 1       | `grid-cols-1` |
| 640+     | 2       | `sm:grid-cols-2` |

### Projects Grid

| Viewport | Columns |
|----------|---------|
| <640px   | 1       |
| 640+     | 2       |

### Two-Column Content Layout

| Viewport | Columns | `grid-cols-*` |
|----------|---------|---------------|
| <1024px  | 1       | `grid-cols-1` |
| 1024+    | 3 (2+1) | `lg:grid-cols-3` |

### Gap Adjustments

- Mobile: `gap-3` (stats), `gap-4` (sections)
- Desktop: `gap-4` (stats), `gap-6` (sections)

---

## 4. Touch Optimization (Apple HIG 44×44px)

### Minimum Touch Targets

| Element | Mobile | Desktop |
|---------|--------|---------|
| Nav items | `min-h-[44px]` + `py-3` | `py-2.5` |
| Hamburger button | `w-10 h-10` (40×40 → 44×44 with padding) | Hidden |
| Manifest button | `py-2.5 px-5` | `py-1.5 px-4` |
| "+ View all" | `min-h-[44px]` | `py-1` |
| Signal items | `py-3` | `py-2` |
| Schedule items | `min-h-[44px]` | `py-1` |

### Font Sizes on Mobile

| Current | Mobile override | Rationale |
|---------|----------------|-----------|
| `text-[10px]` | `text-[11px]` md:`text-[10px]` | Minimum legibility |
| `text-[11px]` | `text-xs` md:`text-[11px]` | Readable at arm's length |
| `text-xs` (12px) | Same (or `text-sm` 14px for nav) | OK at 12px for labels |
| `text-sm` (14px) | `text-sm` or `text-base` for body | Keep as-is, readable |

### Spacing

- Interactive elements: `gap-3` minimum between adjacent tappable items
- Cards: `p-4` (mobile), `p-5` (desktop) — already good
- Header: `px-4` (mobile), `px-8` (desktop)

---

## 5. Viewport & Safe Area Insets

### Viewport Meta (layout.tsx)

```typescript
import type { Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
```

This generates: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`

### CSS Custom Properties for Safe Areas

```css
:root {
  --sat: env(safe-area-inset-top, 0px);
  --sar: env(safe-area-inset-right, 0px);
  --sab: env(safe-area-inset-bottom, 0px);
  --sal: env(safe-area-inset-left, 0px);
}
```

### Application

| Element | Safe area rule |
|---------|----------------|
| Sidebar brand area | `padding-top: calc(1rem + var(--sat))` |
| Sidebar auth footer | `padding-bottom: calc(1rem + var(--sab))` |
| Header (sticky) | `padding-top: calc(0.5rem + var(--sat))` |
| Bottom of page | `padding-bottom: calc(0.5rem + var(--sab))` |

---

## 6. Performance Optimizations

### Component Lazy Loading

```typescript
const SignalFeed = dynamic(() => import("./signal-feed"), {
  loading: () => <div className="glass-chrome rounded-xl p-5 h-48 animate-pulse" />,
});

const AtelierProjects = dynamic(() => import("./atelier-projects"), {
  loading: () => <div className="glass-chrome rounded-xl p-5 h-32 animate-pulse" />,
});
```

**Priority:**
- Above-the-fold: `<QuickStats>`, `<ManifestationPrompt>` — EAGER
- Below-the-fold: `<SignalFeed>`, `<AtelierProjects>` — LAZY (deferred)
- Right rail: `<PipelineSection>`, rhythm, system status — EAGER (simple rendering)

### Image Optimization

- Replace inline SVGs with `next/image` if they exceed ~2KB
- All current icons/patterns are inline SVG — no image optimization needed yet
- When external images are added, MUST use `next/image` with `width`/`height`

### Render Blocking

- Font: Geist via `next/font` — already optimal (preloaded + self-hosted)
- CSS: Tailwind v4 generates minimal CSS — no purge needed
- Clerk: `@clerk/nextjs` loads async — good

### Body Scroll Lock (Mobile Drawer Open)

```typescript
useEffect(() => {
  if (sidebarOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
  return () => { document.body.style.overflow = ""; };
}, [sidebarOpen]);
```

---

## 7. Accessibility (Mobile)

| Requirement | Implementation |
|-------------|----------------|
| Hamburger `aria-label` | `"Open sidebar"` / `"Close sidebar"` |
| `aria-expanded` | Toggles on hamburger button |
| Nav `role="navigation"` | On `<nav>` in sidebar |
| Backdrop `aria-hidden` | `true` (not interactive) |
| Skip link | `href="#main-content"` at top of page |
| Focus trap | When sidebar open on mobile, trap focus inside |
| Reduced motion | `@media (prefers-reduced-motion)` disables transitions |

---

## 8. File Change Summary

| File | Change type | Description |
|------|-------------|-------------|
| `src/app/layout.tsx` | **Modified** | Added `viewport` export, safe-area CSS vars on body |
| `src/app/page.tsx` | **Modified** | Added `"use client"`, hamburger, responsive sidebar, touch targets, responsive grids |
| `src/app/globals.css` | **Modified** | Added safe-area vars, touch-target utility, reduced-motion, scroll-lock, header glass |
| `docs/MOBILE_OPTIMIZATION.md` | **New** | This document |
| `docs/MOBILE_TESTING_CHECKLIST.md` | **New** | Device test matrix |

---

## 9. Theme Compatibility

All optimizations maintain the Luminous Depth identity:

| Theme element | Mobile adaptation |
|---------------|-------------------|
| Magenta glow | Same, backdrop-filter ensures contrast |
| Glass-chrome cards | Same, backdrop-filter works on iOS 13+ |
| Shimmer text | Same, GPU-accelerated on mobile |
| Dark void background | Saves battery on OLED screens |
| Chrome borders | Same, subtle on all sizes |

**No theme values are changed.** Only layout, spacing, and touch targets are adjusted via responsive Tailwind classes and CSS utilities.
