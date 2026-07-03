# EFFELIX AI INNOVATIONS - Design System

> **Sprint 1 - Task 1: Design Foundation**
> Premium design system for modern AI company portfolio

---

## 📋 Table of Contents

- [Overview](#overview)
- [Design Principles](#design-principles)
- [Quick Start](#quick-start)
- [Folder Structure](#folder-structure)
- [Design Tokens](#design-tokens)
- [Components](#components)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Next Steps](#next-steps)

---

## 🎯 Overview

This design system provides a comprehensive foundation for the Effelix AI Innovations website. It establishes consistent visual language, component patterns, and accessibility standards that scale with the brand.

### Design Inspiration
- **Apple** - Minimalism, premium feel, attention to detail
- **Stripe** - Modern gradients, clean typography, smooth interactions
- **Vercel** - Dark theme excellence, geometric precision
- **OpenAI** - Professional yet approachable
- **Linear** - Refined UI patterns, subtle animations
- **Zoho** - Business-focused, trustworthy aesthetic

### Core Values
- **Premium** - High-quality, polished design
- **Scalable** - Modular and maintainable
- **Accessible** - WCAG 2.1 AA compliant
- **Consistent** - Token-driven design decisions
- **Modern** - Contemporary design patterns

---

## 🎨 Design Principles

### 1. Token-First Design
Every design decision is captured as a CSS custom property (design token). This ensures consistency and makes global changes trivial.

### 2. 8px Spacing Grid
All spacing follows an 8px base grid for visual harmony and predictability.

### 3. Dark-First Approach
Primary design is dark theme with light theme as an alternative. Both meet WCAG AA standards.

### 4. Brand Colors
- **Primary Purple** (#8b5cf6) - Innovation, technology, trust
- **Secondary Purple** (#6d28d9) - Depth, sophistication
- **Bronze** (#d4a574) - Premium quality, warmth

### 5. Typography Scale
Modular scale based on major third (1.25) for harmonious proportions.

---

## 🚀 Quick Start

### 1. Include the Design System

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Effelix AI Innovations</title>
  <link rel="stylesheet" href="styles/styles.css">
</head>
<body>
  <!-- Your content here -->
</body>
</html>
```

### 2. Use Design Tokens

```css
.my-component {
  background: var(--color-bg-elevated);
  padding: var(--space-6);
  border-radius: var(--radius-large);
  box-shadow: var(--shadow-md);
}
```

### 3. Use Component Classes

```html
<button class="btn-primary">Get Started</button>
<div class="card-service">
  <h3 class="card__title">Service Title</h3>
  <p class="card__body">Service description</p>
</div>
```

---

## 📁 Folder Structure

```
portfolio/
├── styles/
│   ├── tokens/
│   │   ├── index.css          # Main entry point for all tokens
│   │   ├── colors.css         # Color system (dark/light themes)
│   │   ├── typography.css     # Font families, scales, utilities
│   │   ├── spacing.css        # 8px spacing grid
│   │   ├── border-radius.css  # Corner radius scale
│   │   ├── shadows.css        # Layered shadow system
│   │   ├── effects.css        # Glass effects, transitions, z-index
│   │   └── motion.css         # Animation principles & keyframes
│   │
│   ├── layout/
│   │   ├── containers.css     # Responsive container system
│   │   └── grid.css           # 12-column grid + flex utilities
│   │
│   ├── components/
│   │   ├── buttons.css        # Button system (5 variants)
│   │   ├── cards.css          # Card system (5 types)
│   │   └── icons.css          # Icon system (Lucide)
│   │
│   ├── accessibility.css      # WCAG 2.1 AA guidelines
│   └── styles.css             # Main entry point + utilities
│
├── index.html                 # Homepage (to be created)
├── package.json              # Dependencies (to be created)
└── README.md                 # This file
```

---

## 🎨 Design Tokens

### Colors

#### Brand Colors
```css
--color-brand-purple: #8b5cf6;
--color-brand-purple-light: #a78bfa;
--color-brand-purple-dark: #7c3aed;
--color-secondary-purple: #6d28d9;
--color-bronze: #d4a574;
--color-bronze-hover: #e5b989;
```

#### Backgrounds
```css
--color-bg-primary: #0a0a0f;      /* Main background */
--color-bg-secondary: #12121a;    /* Secondary sections */
--color-bg-elevated: #1a1a24;     /* Cards, modals */
```

#### Text
```css
--color-text-primary: #ffffff;    /* Headlines, important text */
--color-text-secondary: #e5e7eb;  /* Body text */
--color-text-muted: #9ca3af;      /*辅助文本 */
```

#### Semantic Colors
```css
--color-success: #25d366;         /* WhatsApp, success states */
--color-warning: #f59e0b;         /* Warnings */
--color-error: #ef4444;           /* Errors */
--color-info: #3b82f6;            /* Information */
```

#### Opacity Variants
All brand colors have opacity variants from 10% to 90%:
```css
--color-brand-purple-10 through --color-brand-purple-90
--color-bronze-10 through --color-bronze-90
--color-white-10 through --color-white-90
```

### Typography

#### Font Families
```css
--font-heading: 'Inter', sans-serif;
--font-body: 'Inter', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

#### Type Scale
```css
--text-display: clamp(3.5rem, 8vw, 6rem);    /* Hero headlines */
--text-hero: clamp(2.5rem, 6vw, 4.5rem);     /* Main hero */
--text-h1: clamp(2rem, 4vw, 3rem);           /* Page titles */
--text-h2: clamp(1.75rem, 3vw, 2.5rem);      /* Section titles */
--text-h3: clamp(1.5rem, 2.5vw, 2rem);       /* Subsection titles */
--text-h4: 1.25rem;                          /* Card titles */
--text-body-large: 1.125rem;                 /* Lead paragraphs */
--text-body: 1rem;                           /* Default text */
--text-small: 0.875rem;                      /* Secondary text */
--text-caption: 0.75rem;                     /* Labels, metadata */
```

### Spacing

8px base grid with semantic tokens:
```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.5rem;    /* 24px */
--space-6: 2rem;      /* 32px */
--space-7: 2.5rem;    /* 40px */
--space-8: 3rem;      /* 48px */
--space-9: 4rem;      /* 64px */
--space-10: 5rem;     /* 80px */
--space-11: 6rem;     /* 96px */
--space-12: 7.5rem;   /* 120px */
--space-13: 10rem;    /* 160px */
```

### Border Radius

```css
--radius-small: 0.25rem;    /* 4px */
--radius-medium: 0.5rem;   /* 8px */
--radius-large: 0.75rem;   /* 12px */
--radius-xl: 1rem;         /* 16px */
--radius-2xl: 1.5rem;      /* 24px */
--radius-pill: 9999px;     /* Pill shape */
```

### Shadows

Layered shadows with brand colors:
```css
/* Base shadows */
--shadow-xs through --shadow-2xl

/* Brand shadows */
--shadow-brand-sm, --shadow-brand-md, --shadow-brand-lg

/* Bronze shadows */
--shadow-bronze-sm, --shadow-bronze-md, --shadow-bronze-lg

/* Glass shadows */
--shadow-glass-sm, --shadow-glass-md, --shadow-glass-lg

/* Hover shadows */
--shadow-hover-sm, --shadow-hover-md, --shadow-hover-lg
--shadow-hover-brand, --shadow-hover-bronze
```

### Effects

#### Glass Morphism
```css
--glass-bg: rgba(26, 26, 36, 0.6);
--glass-blur: blur(20px);
--glass-border: rgba(255, 255, 255, 0.1);
```

#### Transitions
```css
--transition-fast: 150ms;
--transition-base: 250ms;
--transition-slow: 350ms;
--transition-easing: cubic-bezier(0.4, 0, 0.2, 1);
```

#### Z-Index Scale
```css
--z-index-dropdown: 100;
--z-index-sticky: 200;
--z-index-fixed: 300;
--z-index-modal-backdrop: 400;
--z-index-modal: 500;
--z-index-popover: 600;
--z-index-tooltip: 700;
--z-index-max: 9999;
```

### Breakpoints

```css
--breakpoint-mobile: 640px;
--breakpoint-tablet: 768px;
--breakpoint-laptop: 1024px;
--breakpoint-desktop: 1280px;
--breakpoint-wide: 1536px;
```

### Container Widths

```css
--container-desktop: 1280px;
--container-laptop: 1024px;
--container-tablet: 768px;
--container-mobile: 100%;
```

---

## 🧩 Components

### Buttons

Five button variants with full state management:

#### 1. Primary Button
```html
<button class="btn-primary">Get Started</button>
<button class="btn-primary btn--lg">Large Button</button>
<button class="btn-primary btn--sm">Small</button>
```
- **Usage**: Main CTAs, form submissions
- **States**: Default, Hover, Focus, Disabled, Loading

#### 2. Secondary Button
```html
<button class="btn-secondary">Learn More</button>
```
- **Usage**: Secondary actions, alternative CTAs
- **States**: Default, Hover, Focus, Disabled

#### 3. Ghost Button
```html
<button class="btn-ghost">Cancel</button>
```
- **Usage**: Tertiary actions, low emphasis
- **States**: Default, Hover, Focus, Disabled

#### 4. WhatsApp Button
```html
<button class="btn-whatsapp">
  <svg>...</svg>
  Contact on WhatsApp
</button>
```
- **Usage**: WhatsApp contact CTA
- **States**: Default, Hover, Focus, Disabled

#### 5. Text Link
```html
<a href="#" class="btn-link">Learn more</a>
```
- **Usage**: Inline links, navigation
- **States**: Default, Hover, Focus

### Cards

Five card types for different content:

#### 1. Glass Card
```html
<div class="card-glass">
  <h3>Featured Content</h3>
  <p>With backdrop blur effect</p>
</div>
```
- **Usage**: Hero sections, featured content, overlays
- **Features**: Backdrop blur, semi-transparent

#### 2. Service Card
```html
<div class="card-service">
  <div class="card__icon">...</div>
  <h3 class="card__title">Service Title</h3>
  <p class="card__body">Description</p>
</div>
```
- **Usage**: Service offerings, feature highlights
- **Features**: Top gradient border on hover

#### 3. Feature Card
```html
<div class="card-feature">
  <h3 class="card__title">Feature</h3>
  <p class="card__body">Benefit description</p>
</div>
```
- **Usage**: Feature lists, benefits, capabilities
- **Features**: Minimal design, subtle background

#### 4. Demo Card
```html
<div class="card-demo">
  <img class="card__image" src="demo.png" alt="Demo">
  <div class="card__content">
    <h3 class="card__title">Product Demo</h3>
  </div>
</div>
```
- **Usage**: Product demos, screenshots
- **Features**: Strong border, elevated shadow

#### 5. Pricing Card
```html
<div class="card-pricing card-pricing--featured">
  <h3 class="card__title">Pro Plan</h3>
  <div class="card__body">
    <span>$99/month</span>
  </div>
</div>
```
- **Usage**: Pricing plans, subscription tiers
- **Features**: Highlight border for featured plan

### Icons

**Library**: Lucide Icons
- Consistent stroke width
- Modern, clean design
- Tree-shakeable
- 1000+ icons available

#### Usage
```html
<!-- Icon only -->
<svg class="icon icon--lg icon--brand">...</svg>

<!-- Icon with text -->
<button class="btn-primary">
  <svg class="icon icon--sm">...</svg>
  <span>Button Text</span>
</button>
```

#### Icon Sizes
```css
.icon--xs  /* 12px */
.icon--sm  /* 14px */
.icon--md  /* 16px - default */
.icon--lg  /* 20px */
.icon--xl  /* 24px */
.icon--2xl /* 32px */
.icon--3xl /* 48px */
```

---

## ♿ Accessibility

### WCAG 2.1 AA Compliance

All components meet WCAG 2.1 AA standards:

#### Color Contrast
- ✅ Normal text: 4.5:1 minimum
- ✅ Large text: 3:1 minimum
- ✅ UI components: 3:1 minimum

#### Focus Indicators
- 2px solid outline
- 2px offset
- Brand purple color
- Visible on all backgrounds

#### Touch Targets
- Minimum: 44x44px (WCAG 2.5.5 enhanced)
- Recommended spacing: 24px between targets

#### Keyboard Navigation
- All interactive elements keyboard accessible
- Logical tab order
- Visible focus at all times
- Skip links for main content
- Focus trap for modals

#### Screen Readers
- Semantic HTML first
- ARIA labels for icon-only buttons
- aria-live for dynamic content
- aria-expanded for collapsibles
- Screen reader only utilities (.sr-only)

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  /* All animations disabled */
  /* Essential animations preserved */
}
```

### High Contrast Mode
```css
@media (prefers-contrast: high) {
  /* Enhanced borders */
  /* Removed glass effects */
  /* Stronger focus indicators */
}
```

---

## 🌐 Browser Support

### Fully Supported
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Android Chrome 90+

### Features Used
- CSS Custom Properties (all browsers)
- CSS Grid (all browsers)
- Flexbox (all browsers)
- Backdrop Filter (with -webkit- prefix)
- Clamp() function (all modern browsers)
- prefers-reduced-motion (all modern browsers)
- prefers-contrast (Chrome 96+, Safari 15+)

### Graceful Degradation
- Glass effects fallback to solid backgrounds
- Animations disabled for reduced motion
- Grid layouts fallback to single column

---

## 📝 Usage Guidelines

### Do's ✅
- Use design tokens for all values
- Follow the 8px spacing grid
- Maintain consistent border radius
- Test in both dark and light themes
- Ensure accessibility compliance
- Use semantic HTML
- Test with keyboard navigation

### Don'ts ❌
- Don't use arbitrary spacing values
- Don't hardcode colors
- Don't remove focus indicators
- Don't use px for font sizes (use rem)
- Don't create one-off components
- Don't ignore touch target sizes
- Don't use animation for decoration only

---

## 🔄 Theme Switching

### Dark Theme (Default)
```css
/* Automatically applied */
```

### Light Theme
```html
<html data-theme="light">
  <!-- Light theme applied -->
</html>
```

### System Preference
```css
/* Automatically detects system preference */
@media (prefers-color-scheme: dark) { }
@media (prefers-color-scheme: light) { }
```

---

## 📦 Dependencies

### Required
- **Inter Font** - Google Fonts (loaded automatically)
- **JetBrains Mono** - Google Fonts (loaded automatically)

### Recommended
- **Lucide Icons** - npm install lucide-react
  ```bash
  npm install lucide-react
  ```

---

## 🎯 Next Steps

### Sprint 1 - Task 2 (Pending Approval)
- [ ] Create Navigation component
- [ ] Implement theme toggle
- [ ] Create Hero section
- [ ] Add scroll behavior

### Future Tasks
- [ ] Services section
- [ ] About section
- [ ] Contact form
- [ ] Footer
- [ ] Page transitions
- [ ] Scroll reveal animations
- [ ] Mobile menu
- [ ] Loading states

---

## 📚 Documentation

### Design Tokens
See individual files in `styles/tokens/`:
- `colors.css` - Complete color system
- `typography.css` - Type scale and utilities
- `spacing.css` - 8px grid system
- `border-radius.css` - Corner radius scale
- `shadows.css` - Layered shadows
- `effects.css` - Glass, transitions, z-index
- `motion.css` - Animation principles

### Components
See files in `styles/components/`:
- `buttons.css` - Button specifications
- `cards.css` - Card specifications
- `icons.css` - Icon system

### Accessibility
See `styles/accessibility.css` for:
- WCAG 2.1 AA guidelines
- Focus management
- Keyboard navigation
- Touch target sizes
- ARIA best practices

---

## 🎓 Best Practices

### 1. Always Use Tokens
```css
/* ✅ Good */
.my-component {
  padding: var(--space-6);
  color: var(--color-text-primary);
}

/* ❌ Bad */
.my-component {
  padding: 32px;
  color: #ffffff;
}
```

### 2. Follow Naming Conventions
```css
/* Components: .component-name */
.btn-primary { }
.card-service { }

/* Modifiers: .component--modifier */
.btn--lg { }
.card--featured { }

/* Utilities: .utility-name */
.text-center { }
.d-flex { }
```

### 3. Mobile-First Responsive
```css
/* Base styles (mobile) */
.component { }

/* Tablet and up */
@media (min-width: 768px) { }

/* Desktop and up */
@media (min-width: 1024px) { }
```

### 4. Accessibility First
```html
<!-- ✅ Good -->
<button aria-label="Close menu">
  <svg>...</svg>
</button>

<!-- ❌ Bad -->
<button>
  <svg>...</svg>
</button>
```

---

## 🐛 Known Issues

None at this time. This is the initial design foundation.

---

## 📄 License

Proprietary - Effelix AI Innovations

---

## 👥 Contributors

- **Design System** - Lead Product Designer
- **Implementation** - Senior UI Engineer
- **Architecture** - Frontend Architect

---

## 📞 Support

For questions or issues with the design system, contact the frontend team.

---

**Last Updated**: Sprint 1 - Task 1
**Version**: 1.0.0
**Status**: ✅ Complete - Awaiting Approval