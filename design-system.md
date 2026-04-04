# CalHub Design System
## Premium Calculator Platform - Glassmorphism + Fintech UI

**Version:** 2.0.0  
**Last Updated:** April 4, 2026  
**Status:** Production Ready

---

## 🎨 Design Philosophy

CalHub follows a **Glassmorphism + Premium Fintech** design language inspired by top financial applications like Wise, Revolut, and Stripe. Our design principles are:

1. **Clarity First** - Every element serves a purpose
2. **Premium Feel** - Glass effects, subtle shadows, premium materials
3. **Accessibility** - WCAG 2.1 AA compliant
4. **Performance** - Optimized for 60fps animations
5. **Consistency** - Unified design tokens across all components

---

## 🌈 Color System

### Primary Palette

```json
{
  "primary": {
    "50": "#f0fdf4",
    "100": "#dcfce7",
    "200": "#bbf7d0",
    "300": "#86efac",
    "400": "#4ade80",
    "500": "#22c55e",
    "600": "#16a34a",
    "700": "#15803d",
    "800": "#166534",
    "900": "#14532d",
    "950": "#052e16"
  }
}
```

**Usage:**
- `primary-500`: Primary actions, CTAs
- `primary-600`: Hover states, active states
- `primary-50/100`: Backgrounds, highlights

### Secondary Palette

```json
{
  "secondary": {
    "50": "#f0f9ff",
    "100": "#e0f2fe",
    "200": "#bae6fd",
    "300": "#7dd3fc",
    "400": "#38bdf8",
    "500": "#0ea5e9",
    "600": "#0284c7",
    "700": "#0369a1",
    "800": "#075985",
    "900": "#0c4a6e",
    "950": "#082f49"
  }
}
```

**Usage:**
- `secondary-500`: Secondary actions, links
- `secondary-100/200`: Subtle backgrounds

### Neutral Grays

```json
{
  "gray": {
    "50": "#f9fafb",
    "100": "#f3f4f6",
    "200": "#e5e7eb",
    "300": "#d1d5db",
    "400": "#9ca3af",
    "500": "#6b7280",
    "600": "#4b5563",
    "700": "#374151",
    "800": "#1f2937",
    "900": "#111827",
    "950": "#030712"
  }
}
```

**Usage:**
- `gray-900/950`: Dark mode backgrounds
- `gray-100/200`: Light mode surfaces
- `gray-500/600`: Secondary text

### Accent Palette

```json
{
  "accent": {
    "50": "#fff7ed",
    "100": "#ffedd5",
    "200": "#fed7aa",
    "300": "#fdba74",
    "400": "#fb923c",
    "500": "#f97316",
    "600": "#ea580c",
    "700": "#c2410c",
    "800": "#9a3412",
    "900": "#7c2d12",
    "950": "#431407"
  }
}
```

**Usage:**
- `accent-500`: Warning states, special highlights
- `accent-100`: Notification backgrounds

### Semantic Colors

```json
{
  "success": "#22c55e",
  "warning": "#f59e0b",
  "error": "#ef4444",
  "info": "#3b82f6"
}
```

---

## 📐 Spacing System

Based on an 8px grid system:

```
0: 0px
1: 4px
2: 8px
3: 12px
4: 16px
5: 20px
6: 24px
7: 28px
8: 32px
9: 36px
10: 40px
12: 48px
14: 56px
16: 64px
20: 80px
24: 96px
28: 112px
32: 128px
```

**Usage Examples:**
- `p-4`: Standard padding (16px)
- `m-6`: Standard margin (24px)
- `gap-4`: Standard gap (16px)

---

## 🔤 Typography

### Font Families

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Font Sizes

| Name | Size | Line Height | Weight | Usage |
|------|------|-------------|--------|-------|
| xs | 0.75rem (12px) | 1rem | 400/500 | Captions, labels |
| sm | 0.8125rem (13px) | 1.25rem | 400/500 | Secondary text |
| base | 0.875rem (14px) | 1.5rem | 400/500/600 | Body text |
| lg | 1rem (16px) | 1.5rem | 400/500/600 | Large body |
| xl | 1.125rem (18px) | 1.75rem | 500/600/700 | H4, subtitles |
| 2xl | 1.25rem (20px) | 1.75rem | 600/700 | H3 |
| 3xl | 1.5rem (24px) | 2rem | 600/700 | H2 |
| 4xl | 2rem (32px) | 2.5rem | 700 | H1 |
| 5xl | 3rem (48px) | 1 | 700 | Hero text |
| 6xl | 3.75rem (60px) | 1 | 700 | Large hero |
| 7xl | 4.5rem (72px) | 1 | 700 | XL hero |

### Font Weights

- `font-normal`: 400
- `font-medium`: 500
- `font-semibold`: 600
- `font-bold`: 700

---

## 🎭 Glassmorphism Effects

### Glass Card (Light Mode)

```css
.glass-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}
```

### Glass Card (Dark Mode)

```css
.glass-card-dark {
  background: rgba(31, 41, 55, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}
```

### Glass Button

```css
.glass-button {
  background: rgba(34, 197, 94, 0.15);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 12px;
  color: #16a34a;
  font-weight: 600;
  transition: all 0.2s ease;
}

.glass-button:hover {
  background: rgba(34, 197, 94, 0.25);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(34, 197, 94, 0.2);
}
```

### Frosted Overlay

```css
.frosted-overlay {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
```

---

## 🧩 Component Library

### Buttons

#### Primary Button
```tsx
<button className="btn-primary">
  Calculate
</button>
```

**Styles:**
- Background: `primary-600`
- Text: `white`
- Padding: `px-4 py-2`
- Border-radius: `rounded-lg`
- Hover: `primary-700`
- Active: `primary-800`

#### Secondary Button
```tsx
<button className="btn-secondary">
  Reset
</button>
```

**Styles:**
- Background: `gray-100` (light) / `gray-800` (dark)
- Text: `gray-700` (light) / `gray-200` (dark)
- Hover: `gray-200` (light) / `gray-700` (dark)

#### Glass Button
```tsx
<button className="glass-button">
  View Details
</button>
```

### Input Fields

#### Standard Input
```tsx
<input 
  type="number" 
  className="input-field"
  placeholder="Enter value"
/>
```

**Styles:**
- Border: `1px solid gray-300` (light) / `gray-600` (dark)
- Background: `white` (light) / `gray-900` (dark)
- Border-radius: `rounded-md`
- Focus: `ring-2 ring-primary-500`
- Padding: `px-3 py-2`

#### Input with Unit
```tsx
<div className="input-with-unit">
  <input type="number" className="input-field" />
  <span className="unit-label">$</span>
</div>
```

### Cards

#### Standard Card
```tsx
<div className="card">
  <h3 className="card-title">Title</h3>
  <p className="card-content">Content</p>
</div>
```

**Styles:**
- Background: `white` (light) / `gray-900` (dark)
- Border: `1px solid gray-200` (light) / `gray-800` (dark)
- Border-radius: `rounded-lg`
- Padding: `p-6`
- Shadow: `shadow-sm`

#### Glass Card
```tsx
<div className="glass-card">
  <h3 className="card-title">Title</h3>
  <p className="card-content">Content</p>
</div>
```

#### Elevated Card
```tsx
<div className="card-elevated">
  <h3 className="card-title">Title</h3>
  <p className="card-content">Content</p>
</div>
```

### Result Display

#### Result Panel (Dark)
```tsx
<div className="result-panel">
  <div className="result-primary">$1,234.56</div>
  <div className="result-secondary">Monthly Payment</div>
</div>
```

**Styles:**
- Background: `gray-900` (always dark for contrast)
- Text: `white`
- Border-radius: `rounded-lg`
- Padding: `p-6`
- Primary result: `text-4xl font-bold`

#### Result Grid
```tsx
<div className="result-grid">
  <div className="result-item">
    <span className="result-label">Label</span>
    <span className="result-value">$100</span>
  </div>
</div>
```

### Labels

```tsx
<label className="label">Field Name</label>
```

**Styles:**
- Font-size: `text-sm`
- Font-weight: `font-medium`
- Color: `gray-700` (light) / `gray-300` (dark)
- Margin-bottom: `mb-1.5`

---

## 🎬 Animations

### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 0.2s ease-in-out;
}
```

### Slide Up
```css
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slideUp 0.3s ease-out;
}
```

### Pulse
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

### Transition Defaults
- Duration: `200ms`
- Timing: `ease-in-out`
- Properties: `all`

---

## 📱 Responsive Breakpoints

| Breakpoint | Min Width | Max Width | Usage |
|------------|-----------|-----------|-------|
| xs | 0px | 479px | Extra small (phones) |
| sm | 480px | 639px | Small (large phones) |
| md | 640px | 767px | Medium (tablets) |
| lg | 768px | 1023px | Large (small laptops) |
| xl | 1024px | 1279px | Extra large (desktops) |
| 2xl | 1280px | ∞ | 2X extra large (large screens) |

### Responsive Patterns

```tsx
// Mobile first approach
<div className="
  grid grid-cols-1        /* Mobile: 1 column */
  md:grid-cols-2          /* Tablet: 2 columns */
  lg:grid-cols-3          /* Desktop: 3 columns */
  gap-4
">
```

---

## ♿ Accessibility

### Color Contrast
- Normal text: minimum 4.5:1 contrast ratio
- Large text: minimum 3:1 contrast ratio
- UI components: minimum 3:1 contrast ratio

### Focus States
```css
:focus-visible {
  outline: 2px solid primary-500;
  outline-offset: 2px;
}
```

### ARIA Labels
All interactive elements must have appropriate ARIA labels:
```tsx
<button aria-label="Calculate mortgage payment">
  Calculate
</button>
```

### Keyboard Navigation
- All interactive elements must be focusable
- Tab order must be logical
- Escape key closes modals/dropdowns

---

## 🎯 Component Examples

### Calculator Input Group
```tsx
<div className="space-y-4">
  <div>
    <label className="label">Home Price</label>
    <div className="relative">
      <input
        type="number"
        className="input-field pr-12"
        defaultValue={300000}
      />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
        $
      </span>
    </div>
  </div>
</div>
```

### Result Display Card
```tsx
<div className="glass-card p-6">
  <h3 className="text-sm font-medium text-gray-500 mb-2">
    Monthly Payment
  </h3>
  <div className="text-4xl font-bold text-gray-900 dark:text-white">
    $1,234.56
  </div>
  <div className="mt-4 grid grid-cols-2 gap-4">
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
      <div className="text-xs text-gray-500">Principal</div>
      <div className="text-sm font-semibold">$987.65</div>
    </div>
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
      <div className="text-xs text-gray-500">Interest</div>
      <div className="text-sm font-semibold">$246.91</div>
    </div>
  </div>
</div>
```

---

## 📝 Usage Guidelines

### DO ✅
- Use the design tokens (colors, spacing, typography) consistently
- Apply glassmorphism effects sparingly for emphasis
- Maintain sufficient color contrast
- Test components in both light and dark modes
- Use semantic HTML elements

### DON'T ❌
- Don't use hardcoded colors (use design tokens)
- Don't mix different border radius values randomly
- Don't use more than 3 font weights in one view
- Don't create custom animations without approval
- Don't ignore accessibility requirements

---

**This design system is a living document. Update it as the platform evolves.**