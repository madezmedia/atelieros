# Mobile Testing Checklist — AtelierOS

> Run through every test case on each device before marking a release as ready.

---

## Device Matrix

| Device | Screen | OS version | Browser | Notes |
|--------|--------|------------|---------|-------|
| iPhone SE (3rd gen) | 375×667 | iOS 17+ | Safari | Smallest supported width |
| iPhone 12/13 | 390×844 | iOS 17+ | Safari | Mainstream iPhone |
| iPhone 14 Pro Max | 414×896 | iOS 17+ | Safari | Large notch, Dynamic Island |
| iPad mini (6th) | 768×1024 | iPadOS 17+ | Safari | Tablet — sidebar breakpoint |
| iPad Pro 11" | 834×1194 | iPadOS 17+ | Safari | Large tablet — landscape check |
| Pixel 7 | 412×915 | Android 14 | Chrome | Representative Android |
| Galaxy S23 | 360×780 | Android 14 | Chrome | Small Android |
| Desktop Chrome | 1440×900 | macOS | Chrome | Regression check |
| Desktop Safari | 1440×900 | macOS | Safari | Regression check |

---

## Test Categories

### 1. Viewport & Layout

- [ ] **No horizontal scroll** on any device at any zoom level (100%)
- [ ] **375px (iPhone SE)** — all content fits without clipping
- [ ] **390px (iPhone 12/13)** — comfortable layout
- [ ] **414px (iPhone 14 Pro Max)** — uses space well
- [ ] **768px (iPad mini portrait)** — sidebar visible, comfortable layout
- [ ] **1024px+** — full desktop layout preserved

### 2. Sidebar

- [ ] Sidebar hidden on mobile (<768px) by default
- [ ] Hamburger icon visible on mobile, hidden on desktop
- [ ] Tapping hamburger opens sidebar with smooth slide-in (300ms)
- [ ] Tapping backdrop closes sidebar
- [ ] Swiping right on edge opens sidebar (optional stretch)
- [ ] Tapping a nav item closes sidebar on mobile
- [ ] Sidebar scrolls independently if nav is long
- [ ] Sidebar is fixed 224px width on desktop, full-width on mobile
- [ ] No layout shift when sidebar opens/closes on mobile

### 3. Touch Targets (Apple HIG 44×44px)

- [ ] All nav items are ≥44px tall on mobile
- [ ] Hamburger button ≥44×44px
- [ ] "Manifest" button ≥44px tall on mobile
- [ ] "+ View all signals" link ≥44px tall on mobile
- [ ] Signal feed rows ≥44px tall on mobile
- [ ] Pipeline stage rows increase padding on mobile
- [ ] All buttons in right-rail ≥44px tall on mobile
- [ ] No overlapping touch targets (minimum 8px gap)

### 4. Text Legibility

- [ ] No text smaller than 11px on mobile
- [ ] Body text (cards, descriptions) ≥12px on mobile
- [ ] Nav labels are 14px on mobile
- [ ] Shimmer text readable at mobile sizes
- [ ] Stat values (2xl) remain large on mobile
- [ ] No overflow/clipping on small widths

### 5. Safe Area Insets

- [ ] Content not behind iPhone notch (test on iPhone 14 Pro Max)
- [ ] Content not behind home indicator (test on iPhone X+)
- [ ] Sidebar top respects safe area on notched devices
- [ ] Sidebar bottom respects safe area (home indicator)
- [ ] Header content clear of Dynamic Island
- [ ] Test both portrait and landscape

### 6. Performance & Interaction

- [ ] No jank on sidebar open/close (60fps)
- [ ] Backdrop blur renders smoothly
- [ ] Sparkline SVGs render without artifacts
- [ ] Glass-chrome backdrop-filter works (iOS 13+, Safari 13+)
- [ ] Reduced motion: transitions disabled when `prefers-reduced-motion` enabled
- [ ] Body scroll locked when mobile sidebar open
- [ ] Touch events not delayed (no 300ms tap delay — modern browsers)

### 7. Clerk Auth (Mobile)

- [ ] Sign-in button appears correctly in sidebar
- [ ] Clerk modal opens properly on mobile (full-screen sheet)
- [ ] UserButton popover works on mobile (<768px)
- [ ] Auth state changes reflected without full page reload

### 8. Responsive Grids

- [ ] Quick stats: 1 col on mobile, 2 on 640px+, 4 on 1024px+
- [ ] Projects: 1 col on mobile, 2 on 640px+
- [ ] Pipeline + Signals: 1 col on mobile, 2 on 640px+
- [ ] Two-column layout: single col on mobile, 3-col on 1024px+
- [ ] Cards fill width appropriately at each breakpoint
- [ ] No gaps too wide or too narrow (check gap-3 vs gap-4 vs gap-6)

### 9. Visual Regression

- [ ] Desktop layout unchanged from pre-optimization (check at 1440px)
- [ ] Tablet layout (768–1024px) shows sidebar and comfortable content
- [ ] Theme colors consistent across all breakpoints
- [ ] Glow effects render correctly on mobile
- [ ] Gradient backgrounds smooth on mobile

### 10. Accessibility

- [ ] Hamburger has `aria-label` and `aria-expanded`
- [ ] Sidebar nav has `role="navigation"`
- [ ] Backdrop has `aria-hidden="true"`
- [ ] Focus trapped in sidebar when open on mobile
- [ ] Keyboard navigation works on mobile (with external keyboard)
- [ ] Screen reader announces sidebar state changes

---

## Device-Specific Quick Checks

### iOS Quick Check
- [ ] Open on iPhone SE, verify no horizontal scroll
- [ ] Open sidebar, verify backdrop and slide animation
- [ ] Rotate to landscape, verify layout adapts
- [ ] Check notch area on iPhone 14 Pro Max
- [ ] Enable Reduced Motion in Accessibility, verify transitions disabled

### Android Quick Check
- [ ] Open on Pixel 7, verify all content visible
- [ ] Tap hamburger, verify sidebar opens
- [ ] Check Chrome address bar collapse/expand behavior
- [ ] Check for any Chrome-specific rendering issues
- [ ] Test with font size set to "Large" in system settings

### Desktop Regression
- [ ] 1440px width — verify no changes to layout
- [ ] 1920px width — check max-w-7xl centering
- [ ] Verify sidebar always visible
- [ ] Check no unwanted hamburger on desktop

---

## Pass Criteria

- **All critical tests** (1–5) pass on at least iPhone SE + iPhone 14 Pro Max
- **No regressions** on desktop (category 9)
- **Performance** smooth (category 6) — no jank on mid-range devices
- **Accessibility** validated (category 10)
