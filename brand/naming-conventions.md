# EFFELIX AI INNOVATIONS - Naming Conventions

> **Version 1.0.0**
> Consistent naming patterns for all design system components.

---

## 📋 Table of Contents

- [General Principles](#general-principles)
- [CSS Class Naming](#css-class-naming)
- [CSS Variable Naming](#css-variable-naming)
- [File Naming](#file-naming)
- [Component Naming](#component-naming)
- [Modifier Naming](#modifier-naming)
- [Utility Naming](#utility-naming)
- [JavaScript Naming](#javascript-naming)
- [Examples](#examples)

---

## 🎯 General Principles

### Core Rules
1. **Consistency**: Follow patterns strictly
2. **Clarity**: Names should be self-documenting
3. **Brevity**: Keep names concise but descriptive
4. **Predictability**: Similar components have similar names
5. **Scalability**: Names should work for future additions

### Naming Philosophy
- **Descriptive over brief**: `btn-primary` not `btn-p`
- **Lowercase**: All names in lowercase
- **Hyphen-separated**: Use hyphens, not underscores or camelCase
- **No abbreviations**: Use full words unless universally understood

---

## 🎨 CSS Class Naming

### BEM-Inspired Methodology

We use a modified BEM (Block Element Modifier) approach:

```
.block                    # Component
.block--modifier          # Variant
.block__element           # Child element
.block--modifier .block__element  # Combined
```

### Structure
```
[component]-[type]-[variant]-[state]
```

---

## 🔘 Button Naming

### Pattern
```
.btn-[variant]-[size]-[state]
```

### Base Component
```css
.btn                    /* Base button class */
```

### Variants
```css
.btn-primary            /* Primary CTA */
.btn-secondary          /* Secondary action */
.btn-ghost              /* Tertiary action */
.btn-whatsapp           /* WhatsApp contact */
.btn-link               /* Text link */
```

### Sizes
```css
.btn--sm                /* Small: 32px height */
.btn--lg                /* Large: 48px height */
/* No modifier = default (40px) */
```

### States
```css
.btn:disabled           /* Disabled state */
.btn--loading           /* Loading state */
.btn:focus-visible      /* Focus state */
.btn:hover              /* Hover state */
.btn:active             /* Active state */
```

### With Icons
```css
.btn--icon-left         /* Icon before text */
.btn--icon-right        /* Icon after text */
.btn--icon-only         /* Icon only, no text */
```

### Examples
```html
<button class="btn btn-primary">Get Started</button>
<button class="btn btn-secondary btn--lg">Learn More</button>
<button class="btn btn-ghost btn--sm">Cancel</button>
<button class="btn btn-whatsapp btn--icon-left">
  <svg>...</svg>
  Contact Us
</button>
```

---

## 🃏 Card Naming

### Pattern
```
.card-[type]-[variant]-[state]
```

### Base Component
```css
.card                   /* Base card class */
```

### Types
```css
.card-glass             /* Glass morphism card */
.card-service           /* Service offering card */
.card-feature           /* Feature/benefit card */
.card-demo              /* Product demo card */
.card-pricing           /* Pricing plan card */
```

### Variants
```css
.card--icon-header      /* Card with icon header */
.card--image            /* Card with image */
.card--horizontal       /* Horizontal layout */
.card--interactive      /* Clickable card */
```

### States
```css
.card--featured         /* Featured/highlighted */
.card:hover             /* Hover state */
.card:active            /* Active state */
```

### Elements
```css
.card__header           /* Card header section */
.card__title            /* Card title */
.card__subtitle         /* Card subtitle */
.card__body             /* Card body content */
.card__footer           /* Card footer */
.card__icon             /* Card icon */
.card__image            /* Card image */
.card__content          /* Card content wrapper */
```

### Examples
```html
<div class="card card-service">
  <div class="card__icon">...</div>
  <div class="card__header">
    <h3 class="card__title">Service Title</h3>
  </div>
  <div class="card__body">
    <p>Service description</p>
  </div>
</div>

<div class="card card-pricing card--featured">
  <div class="card__header">
    <h3 class="card__title">Pro Plan</h3>
  </div>
  <div class="card__body">
    <p>$99/month</p>
  </div>
</div>
```

---

## 🎯 Icon Naming

### Pattern
```
.icon-[size]-[style]-[color]
```

### Base Component
```css
.icon                  /* Base icon class */
```

### Sizes
```css
.icon--xs              /* 12px */
.icon--sm              /* 14px */
.icon--md              /* 16px (default) */
.icon--lg              /* 20px */
.icon--xl              /* 24px */
.icon--2xl             /* 32px */
.icon--3xl             /* 48px */
```

### Styles
```css
.icon--thin            /* 1px stroke */
.icon--normal          /* 1.5px stroke (default) */
.icon--bold            /* 2px stroke */
.icon--thick           /* 2.5px stroke */
```

### Colors
```css
.icon--muted           /* Muted text color */
.icon--brand           /* Brand purple */
.icon--bronze          /* Bronze accent */
.icon--success         /* Success green */
.icon--warning         /* Warning amber */
.icon--error           /* Error red */
.icon--info            /* Info blue */
```

### Positioning
```css
.icon--left            /* Margin right */
.icon--right           /* Margin left */
.icon--top             /* Margin bottom */
.icon--only            /* Icon only button */
```

### Animations
```css
.icon--spin            /* Rotating animation */
.icon--pulse           /* Pulsing animation */
```

### Examples
```html
<svg class="icon icon--lg icon--brand">...</svg>
<svg class="icon icon--md icon--normal icon--left">...</svg>
<button class="icon-button icon--sm">...</button>
```

---

## 📐 Layout Naming

### Container
```css
.container             /* Default: 1280px */
.container--laptop     /* 1024px */
.container--tablet     /* 768px */
.container--narrow     /* 768px */
.container--wide       /* 1440px */
.container--full       /* 100% */
.container--fluid      /* Full width with padding */
```

### Grid
```css
.grid                  /* 12-column grid */
.grid--no-gap          /* No gap */
.grid--sm-gap          /* Small gap */
.grid--lg-gap          /* Large gap */
.grid--auto            /* Auto-fit grid */
.grid--auto-sm         /* Auto-fit small */
.grid--auto-lg         /* Auto-fit large */
```

### Grid Columns
```css
.col-1 through .col-12     /* Desktop columns */
.col-md-1 through .col-md-12 /* Tablet columns */
.col-sm-6                  /* Mobile half-width */
```

### Flexbox
```css
.flex                  /* display: flex */
.flex--row             /* flex-direction: row */
.flex--column          /* flex-direction: column */
.flex--wrap            /* flex-wrap: wrap */
.flex--center          /* align + justify center */
.flex--between         /* justify-content: space-between */
.flex--gap-sm          /* gap: 12px */
.flex--gap-md          /* gap: 16px */
.flex--gap-lg          /* gap: 24px */
```

### Alignment
```css
.items-center          /* align-items: center */
.items-start           /* align-items: flex-start */
.items-end             /* align-items: flex-end */
.justify-center        /* justify-content: center */
.justify-between       /* justify-content: space-between */
.justify-end           /* justify-content: flex-end */
```

---

## 📝 Typography Naming

### Pattern
```
.text-[type]-[weight]-[color]
```

### Type Scale
```css
.text-hero-display     /* Largest: 60-112px */
.text-display          /* 48-80px */
.text-h1               /* 36-56px */
.text-h2               /* 30-44px */
.text-h3               /* 24-32px */
.text-h4               /* 20px */
.text-body-large       /* 20px */
.text-body             /* 16px */
.text-small            /* 14px */
.text-caption          /* 12px */
.text-mono             /* Monospace */
```

### Weights
```css
.font-normal           /* 400 */
.font-medium           /* 500 */
.font-semibold         /* 600 */
.font-bold             /* 700 */
.font-extrabold        /* 800 */
```

### Colors
```css
.text-primary          /* Primary text */
.text-secondary        /* Secondary text */
.text-muted            /* Muted text */
.text-brand            /* Brand purple */
.text-bronze           /* Bronze accent */
.text-success          /* Success green */
.text-warning          /* Warning amber */
.text-error            /* Error red */
.text-info             /* Info blue */
```

### Alignment
```css
.text-left             /* text-align: left */
.text-center           /* text-align: center */
.text-right            /* text-align: right */
```

---

## 🎨 Color & Background Naming

### Backgrounds
```css
.bg-primary            /* Main background */
.bg-secondary          /* Secondary background */
.bg-tertiary           /* Tertiary background */
.bg-elevated           /* Elevated surface */
.bg-brand              /* Brand purple */
.bg-transparent        /* Transparent */
```

### Opacity
```css
.opacity-0             /* 0% */
.opacity-50            /* 50% */
.opacity-100           /* 100% */
```

---

## 📦 Spacing Naming

### Pattern
```
.p-[size]              /* Padding */
.m-[size]              /* Margin */
```

### Spacing Scale
```css
.p-0 through .p-6     /* Padding utilities */
.m-0, .m-auto         /* Margin utilities */
.mx-auto               /* Horizontal center */
.my-auto               /* Vertical center */
```

---

## 🔲 Border & Shadow Naming

### Border Radius
```css
.rounded-none          /* 0 */
.rounded-sm            /* 4px */
.rounded-md            /* 8px */
.rounded-lg            /* 12px */
.rounded-xl            /* 16px */
.rounded-pill          /* 9999px */
```

### Shadows
```css
.shadow-none           /* No shadow */
.shadow-sm             /* Small shadow */
.shadow-md             /* Medium shadow */
.shadow-lg             /* Large shadow */
.shadow-xl             /* Extra large shadow */
```

---

## 🎬 Animation Naming

### Pattern
```
.animate-[type]-[direction]
```

### Animations
```css
.animate-fade-in       /* Fade in */
.animate-fade-out      /* Fade out */
.animate-slide-up      /* Slide up */
.animate-slide-down    /* Slide down */
.animate-slide-left    /* Slide left */
.animate-slide-right   /* Slide right */
.animate-scale-in      /* Scale in */
.animate-spin          /* Rotate */
.animate-pulse         /* Pulse */
```

### Stagger
```css
.stagger-children      /* Stagger children animation */
```

---

## 📱 Responsive Naming

### Pattern
```
.[breakpoint]:[utility]
```

### Breakpoints
```css
.sm:                   /* max-width: 640px */
.md:                   /* max-width: 768px */
.lg:                   /* max-width: 1024px */
.xl:                   /* min-width: 1025px */
```

### Examples
```css
.sm:d-none             /* Hide on mobile */
.md:d-flex             /* Flex on tablet */
.lg:text-center        /* Center text on laptop */
```

---

## ♿ Accessibility Naming

### Screen Reader Only
```css
.sr-only               /* Hide visually, available to screen readers */
.sr-only-focusable     /* Show on focus */
```

### Focus
```css
.skip-link             /* Skip to main content */
.focus-container       /* Focus container */
```

---

## 🧩 Component Naming Rules

### General Rules
1. **Component first**: `.component-name`
2. **Modifier second**: `.component--modifier`
3. **Element third**: `.component__element`
4. **State last**: `.component:state` or `.component--state`

### Hierarchy
```
Component (block)
  └─ Element (child)
      └─ Modifier (variant)
          └─ State (condition)
```

### Examples
```css
/* Component */
.card { }

/* Component + Modifier */
.card--featured { }
.card--interactive { }

/* Component + Element */
.card__header { }
.card__title { }
.card__body { }

/* Component + Element + Modifier */
.card__header--centered { }

/* Component + State */
.card:hover { }
.card:focus-visible { }
```

---

## 📁 File Naming

### CSS Files
```
kebab-case.css        /* All lowercase, hyphen-separated */
```

### Examples
```css
colors.css            /* Not: Colors.css or color.css */
typography.css        /* Not: type.css or typography.css */
border-radius.css     /* Not: border_radius.css */
button-states.css     /* Not: buttonStates.css */
```

### Structure
```
tokens/               /* Design tokens */
  colors.css
  typography.css
  spacing.css
  
layout/               /* Layout systems */
  containers.css
  grid.css
  
components/           /* Components */
  buttons.css
  cards.css
  icons.css
  
utilities/            /* Utility classes */
  spacing.css
  typography.css
```

---

## 🔧 JavaScript Naming

### General Rules
- **camelCase**: Variables and functions
- **PascalCase**: Classes and components
- **UPPERCASE**: Constants
- **kebab-case**: File names

### Examples
```javascript
// Variables
const primaryColor = '#8b5cf6';
let isVisible = true;

// Functions
function handleClick() { }
const toggleTheme = () => { };

// Classes
class ButtonComponent { }
class CardComponent { }

// Constants
const BREAKPOINTS = { mobile: 640, tablet: 768 };
const Z_INDEX = { modal: 500, dropdown: 100 };

// Files
theme-toggle.js
scroll-reveal.js
mobile-menu.js
```

---

## 📦 Component Organization

### Directory Structure
```
components/
├── buttons/
│   ├── Button.jsx
│   ├── Button.css
│   ├── PrimaryButton.jsx
│   └── index.js
├── cards/
│   ├── Card.jsx
│   ├── Card.css
│   ├── ServiceCard.jsx
│   └── index.js
└── icons/
    ├── Icon.jsx
    └── index.js
```

### Index Exports
```javascript
// components/buttons/index.js
export { default as Button } from './Button';
export { default as PrimaryButton } from './PrimaryButton';
export { default as SecondaryButton } from './SecondaryButton';
```

---

## 🎯 Naming Checklist

Before naming any component:

- [ ] Is it descriptive?
- [ ] Is it consistent with existing names?
- [ ] Is it lowercase and hyphen-separated?
- [ ] Does it follow the pattern?
- [ ] Is it scalable (room for variants)?
- [ ] Is it predictable?
- [ ] Can someone understand it without explanation?

---

## 🚫 Naming Don'ts

### Don't Use
- ❌ Abbreviations (btn → button)
- ❌ Acronyms without context
- ❌ Numbers (btn1, btn2)
- ❌ Special characters (@, #, $)
- ❌ Spaces (use hyphens)
- ❌ Underscores (use hyphens)
- ❌ CamelCase in CSS
- ❌ PascalCase in CSS
- ❌ Generic names (box, container, widget)

### Don't Create
- ❌ One-off names (btn-special-just-for-this)
- ❌ Context-dependent names (btn-hero-only)
- ❌ State in name (btn-hover-state)
- ❌ Position in name (btn-top-right)

---

## ✅ Naming Do's

### Do Use
- ✅ Full words (button, not btn)
- ✅ Hyphens (button-primary, not button_primary)
- ✅ Lowercase (button-primary, not Button-Primary)
- ✅ Descriptive (card-service, not card-1)
- ✅ Consistent (all buttons start with btn-)
- ✅ Scalable (room for btn-primary, btn-secondary)
- ✅ Predictable (btn-* for all buttons)

---

## 📚 Naming Examples

### Good Names
```css
.btn-primary
.card-service
.icon--lg
.text-h1
.container--fluid
.grid--auto
.shadow-brand-md
.animate-slide-up
```

### Bad Names
```css
.btn1
.card1
.icon-lg
.h1-text
.container-fluid
.grid-auto
.shadow-md-brand
.slide-up-anim
```

---

## 🔄 Naming Evolution

### When to Rename
- Name is misleading
- Pattern has changed
- Component purpose changed
- Team consensus reached

### How to Rename
1. Update CSS class
2. Update all HTML/JSX usages
3. Update documentation
4. Update tests
5. Communicate to team
6. Update this document

---

## 📖 Documentation

### Every Component Must Have
- **Name**: What it's called
- **Pattern**: Naming pattern used
- **Variants**: Available variants
- **States**: Available states
- **Examples**: Code examples
- **Usage**: When to use

### Example Documentation
```markdown
## Button Primary

**Class**: `.btn-primary`
**Pattern**: `.btn-[variant]`
**Variants**: None
**States**: hover, focus, disabled, loading

### Usage
Main CTA for important actions.

### Example
<button class="btn btn-primary">Get Started</button>
```

---

## 🎓 Teaching Naming Conventions

### Onboarding
1. Review this document
2. Study existing components
3. Practice with examples
4. Get feedback from team
5. Follow patterns strictly

### Code Review
- Check naming consistency
- Suggest improvements
- Update documentation
- Share knowledge

### Team Alignment
- Regular naming reviews
- Update conventions as needed
- Document decisions
- Communicate changes

---

**Last Updated**: Sprint 1 - Task 1.1
**Version**: 1.0.0
**Status**: ✅ Active - Follow Strictly