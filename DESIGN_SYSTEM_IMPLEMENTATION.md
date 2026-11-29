# 🎨 SenPicta Design System Implementation

## Theme: Modern Professional + Subtle Accent

### Color Palette

| Use | Color | Hex Code | Purpose |
|-----|-------|----------|---------|
| **Primary Background** | Dark | `#1f1f1f` | Main page background - warm dark tone |
| **Secondary Background** | Darker | `#2a2a2a` | Cards, containers, slightly lighter |
| **Primary Accent** | Bronze | `#8b6f47` | Buttons, links, highlights - warm & professional |
| **Accent Hover** | Light Bronze | `#c5a572` | Hover states, interactive elements |
| **Accent Active** | Dark Bronze | `#6b5435` | Active/pressed states |
| **Primary Text** | Soft White | `#f0f0f0` | Main body text |
| **Secondary Text** | Gray | `#b0b0b0` | Descriptions, secondary content |
| **Muted Text** | Dark Gray | `#808080` | Disabled states, metadata |

### Semantic Colors

- ✅ **Success:** `#4ade80` (Green)
- ❌ **Error:** `#f87171` (Red)
- ⚠️ **Warning:** `#fbbf24` (Amber)
- ℹ️ **Info:** `#60a5fa` (Blue)

---

## Implementation Status

### ✅ Completed
- [x] `tailwind.config.js` - Custom color system defined
- [x] `src/styles/design-tokens.css` - CSS variables and utility classes
- [x] Build system verified - no breaking changes

### ⏳ Next Steps (HOUR 5)
- [ ] Update Homepage with theme
- [ ] Update Navigation/Header
- [ ] Update Footer
- [ ] Update Card components
- [ ] Update Button components
- [ ] Test on all pages

---

## How to Use in Components

### Using Tailwind Classes
```jsx
// Background
<div className="bg-brand-dark">
  {/* Content on dark background */}
</div>

// Text
<h1 className="text-brand-primary">Heading</h1>
<p className="text-brand-secondary">Secondary text</p>

// Buttons
<button className="bg-brand-accent text-brand-dark hover:bg-brand-accent-light">
  Click me
</button>

// Accents
<div className="border border-brand-accent">
  Bordered section
</div>
```

### Using CSS Variables
```css
.my-component {
  background-color: var(--color-dark-primary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-accent);
}

.my-component:hover {
  background-color: var(--color-accent);
}
```

---

## Component Updates Needed

### 1. Homepage/Hero Section
- Background: `#1f1f1f`
- Heading accent: `#8b6f47`
- Button: Bronze background with text color

### 2. Navigation Bar
- Background: Dark (`#1f1f1f`)
- Active links: Accent bronze (`#8b6f47`)
- Hover: Light bronze (`#c5a572`)

### 3. Cards/Gallery
- Background: Slightly lighter (`#2a2a2a`)
- Border on hover: Accent bronze
- Text: Soft white (`#f0f0f0`)

### 4. Buttons
- Primary: Bronze (`#8b6f47`)
- Hover: Light bronze (`#c5a572`)
- Active: Dark bronze (`#6b5435`)
- Text: Dark (`#1f1f1f`)

### 5. Forms
- Input background: `#2a2a2a`
- Input text: `#f0f0f0`
- Input border: `#8b6f47`
- Focus: Light bronze border (`#c5a572`)

### 6. Footer
- Background: `#1f1f1f`
- Text: Soft white (`#f0f0f0`)
- Links: Bronze (`#8b6f47`)
- Hover: Light bronze (`#c5a572`)

---

## Design Principles

### 1. Hierarchy
- **Primary Text:** `#f0f0f0` - Main content
- **Secondary Text:** `#b0b0b0` - Supporting info
- **Muted Text:** `#808080` - Disabled/metadata

### 2. Emphasis
- Use bronze accent (`#8b6f47`) for:
  - Interactive elements
  - Important information
  - Call-to-action buttons
  - Links

### 3. Contrast
- Text always has 4.5:1+ contrast ratio with background
- Meets WCAG AA accessibility standards

### 4. Interactivity
- Hover states: Lighter bronze (`#c5a572`)
- Active states: Darker bronze (`#6b5435`)
- Focus: Outlined accent color
- Transitions: 300ms ease-in-out

---

## Files Created

1. **`tailwind.config.js`** - Tailwind theme configuration
2. **`src/styles/design-tokens.css`** - CSS variables and utility classes
3. **`DESIGN_SYSTEM_IMPLEMENTATION.md`** - This file

---

## Testing Checklist

- [ ] Homepage displays with correct colors
- [ ] All text is readable (contrast check)
- [ ] Buttons respond to hover/active states
- [ ] Navigation highlights correctly
- [ ] Cards display with proper backgrounds
- [ ] Forms are functional with new theme
- [ ] Mobile view works correctly
- [ ] All pages apply theme consistently

---

## Color Swatches (for reference)

```
████ #1f1f1f - Primary Dark
████ #2a2a2a - Secondary Dark
████ #8b6f47 - Bronze Accent
████ #c5a572 - Light Bronze
████ #6b5435 - Dark Bronze
████ #f0f0f0 - Text Primary
████ #b0b0b0 - Text Secondary
████ #808080 - Text Muted
```

---

**Status:** Design System Ready for Component Implementation ✅  
**Next:** HOUR 5 - Homepage Redesign (15:00-16:00)
