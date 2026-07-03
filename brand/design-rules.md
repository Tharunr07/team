# EFFELIX AI INNOVATIONS - Design Rules

> **Version 1.0.0**
> Non-negotiable rules that govern all design decisions.

---

## 📋 Table of Contents

- [Color Rules](#color-rules)
- [Spacing Rules](#spacing-rules)
- [Typography Rules](#typography-rules)
- [Layout Rules](#layout-rules)
- [Component Rules](#component-rules)
- [Animation Rules](#animation-rules)
- [Content Rules](#content-rules)
- [Accessibility Rules](#accessibility-rules)

---

## 🎨 Color Rules

### Gradient Usage

#### Maximum Two Gradients Per Page
- **Rule**: Never use more than two gradients on a single page
- **Reason**: Prevents visual chaos and maintains focus
- **Exception**: Hero section may use one gradient background + one accent gradient

#### Approved Gradient Types
1. **Hero Gradient**: `--gradient-hero-primary` - For hero backgrounds only
2. **Brand Gradient**: `--gradient-brand-subtle` - For CTAs and highlights
3. **Brand Glow**: `--gradient-brand-glow` - For subtle accent effects

#### Prohibited Gradients
- ❌ Rainbow gradients
- ❌ More than 2 color stops
- ❌ Gradients on text (except logos)
- ❌ Animated gradients (unless specified)

### Color Application

#### Primary Colors
- **Brand Purple**: Use for primary CTAs, links, focus states, key highlights
- **Bronze**: Use ONLY as accent (badges, icons, small highlights)
- **Never**: Use bronze as primary background or large areas

#### Background Colors
- **Dark Graphite**: Primary background (#0d0d12)
- **Never**: Pure black (#000000) or pure white (#FFFFFF)
- **Always**: Use surface colors for elevation (surface-1, surface-2, surface-3)

#### Text Colors
- **Primary Text**: White (#ffffff) on dark backgrounds
- **Minimum Contrast**: 4.5:1 for normal text, 3:1 for large text
- **Never**: Use light gray on white or dark gray on black

#### Semantic Colors
- **Success (Green)**: WhatsApp button, success messages only
- **Warning (Amber)**: Alerts and warnings only
- **Error (Red)**: Error states only
- **Info (Blue)**: Information only

---

## 📐 Spacing Rules

### The 8px Grid

#### Non-Negotiable
- **Rule**: All spacing MUST use the 8px grid system
- **Allowed values**: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 120, 160
- **Never**: Use arbitrary values like 7px, 13px, 27px

#### Spacing Hierarchy
```
Micro spacing:  4px, 8px   (between icon and text)
Element spacing: 12px, 16px (between form elements)
Component spacing: 24px, 32px (between components)
Section spacing: 48px, 64px (between sections)
Page spacing: 96px, 120px (major sections)
```

### Whitespace Rules

#### Generous Whitespace
- **Rule**: Always use whitespace generously
- **Minimum**: Never less than 16px between major elements
- **Preferred**: 32px+ between sections
- **Luxury**: 64px+ for hero sections

#### No Crowding
- **Rule**: Never crowd elements together
- **Test**: If it feels spacious, it's probably right
- **Exception**: Dense data tables (with clear headers)

#### Breathing Room
- **Rule**: Every element needs breathing room
- **Padding**: Minimum 16px inside cards/containers
- **Margins**: Minimum 24px between sections

---

## 🔤 Typography Rules

### Hierarchy

#### One H1 Per Page
- **Rule**: Each page has exactly one H1
- **Usage**: Page title or main headline
- **Never**: Multiple H1s on one page

#### Heading Spacing
- **H1**: 32px margin-bottom
- **H2**: 24px margin-bottom
- **H3**: 16px margin-bottom
- **H4**: 12px margin-bottom

#### Paragraph Width
- **Maximum**: 65 characters (optimal reading length)
- **Never**: Full-width paragraphs on desktop
- **Always**: Use max-width constraint

### Font Usage

#### Typeface Rules
- **Headings**: Inter (Bold/Extrabold only)
- **Body**: Inter (Regular/Medium only)
- **Code**: JetBrains Mono
- **Never**: Mix more than 2 typefaces

#### Font Weight Rules
- **H1-H3**: Bold (700) or Extrabold (800)
- **H4**: Semibold (600)
- **Body**: Regular (400) or Medium (500)
- **Never**: Use Light weights (300)

#### Letter Spacing
- **Large text**: Negative tracking (-0.02em to -0.04em)
- **Body text**: Normal (0)
- **Small text**: Normal (0)
- **Captions**: Slight tracking (+0.025em)

### Readability

#### Line Height
- **Headlines**: 1.1-1.25 (tight)
- **Body**: 1.6-1.65 (relaxed)
- **Never**: Less than 1.5 for body text

#### Font Size
- **Minimum body**: 16px (1rem)
- **Never**: Go below 14px for body text
- **Minimum caption**: 12px (0.75rem)

---

## 📐 Layout Rules

### Container Rules

#### Maximum Widths
- **Desktop**: 1280px
- **Laptop**: 1024px
- **Tablet**: 768px
- **Mobile**: 100% (with 16px padding)

#### Centering
- **Rule**: All content must be centered
- **Method**: `margin: 0 auto` or flexbox centering
- **Never**: Left-aligned content without reason

### Grid Rules

#### 12-Column Grid
- **Rule**: Use 12-column grid for layouts
- **Columns**: 1, 2, 3, 4, 6, 12 (most common)
- **Avoid**: 5, 7, 8, 9, 10, 11 (unless necessary)

#### Responsive Behavior
- **Desktop**: 12 columns
- **Tablet**: 6-8 columns
- **Mobile**: 1 column (stacked)

### Alignment

#### Consistent Alignment
- **Left-align**: All text content
- **Center-align**: Hero headlines, CTAs
- **Right-align**: Rarely (dates, numbers in tables)
- **Never**: Justified text

---

## 🧩 Component Rules

### Button Rules

#### Primary CTA
- **Rule**: Maximum ONE primary CTA per section
- **Purpose**: The most important action
- **Style**: `.btn-primary` with brand purple

#### Secondary Actions
- **Rule**: Maximum TWO secondary CTAs per section
- **Style**: `.btn-secondary` or `.btn-ghost`
- **Placement**: Below primary CTA

#### Button Hierarchy
1. Primary (brand purple, filled)
2. Secondary (outlined, brand purple)
3. Ghost (transparent, text only)
4. WhatsApp (green, for contact only)

### Card Rules

#### Card Types
- **Glass**: Hero sections, featured content
- **Service**: Service offerings
- **Feature**: Benefits and features
- **Demo**: Product showcases
- **Pricing**: Pricing plans

#### Card Consistency
- **Rule**: Use same card type within a section
- **Exception**: Pricing section (featured card different)
- **Never**: Mix card types randomly

### Icon Rules

#### Icon Library
- **Rule**: Use ONLY Lucide icons
- **No exceptions**: No custom icons without approval
- **Stroke**: 1.5px default
- **Size**: Follow icon size scale

---

## 🎬 Animation Rules

### When to Animate

#### Appropriate
- ✅ Hover states (buttons, cards, links)
- ✅ Page transitions
- ✅ Scroll reveal (content entering viewport)
- ✅ Loading states
- ✅ Interactive feedback (clicks, toggles)

#### Inappropriate
- ❌ Decoration only
- ❌ Attention-seeking
- ❌ Without purpose
- ❌ On every element

### Duration Rules

#### Timing Standards
- **Hover**: 200-250ms
- **Click/Active**: 150ms
- **Page Transition**: 300-400ms
- **Scroll Reveal**: 400-600ms
- **Loading**: 600-800ms (loops)

### Easing Rules

#### Approved Easing
- **Default**: `cubic-bezier(0.4, 0, 0.2, 1)`
- **Entrance**: `cubic-bezier(0, 0, 0.2, 1)` (ease-out)
- **Exit**: `cubic-bezier(0.4, 0, 1, 1)` (ease-in)
- **Bounce**: `cubic-bezier(0.34, 1.56, 0.64, 1)` (sparingly)

#### Prohibited
- ❌ Linear (except spinners)
- ❌ Bounce on everything
- ❌ Custom easing without approval

---

## 📝 Content Rules

### CTA Rules

#### One Primary CTA Per Section
- **Rule**: Maximum one primary CTA per section
- **Reason**: Prevents decision paralysis
- **Exception**: Pricing section (2-3 pricing cards)

#### CTA Clarity
- **Rule**: Every CTA must be clear and action-oriented
- **Format**: Verb + Object
- **Example**: "Get Started", "Download Guide", "Schedule Demo"

### Image Rules

#### No Stock Photos
- **Rule**: Never use generic stock business photos
- **Alternative**: Custom photography, authentic imagery
- **Exception**: None

#### No AI-Generated Content
- **Rule**: Never use AI-generated illustrations
- **Rule**: Never use AI-generated faces
- **Rule**: Never use AI-generated scenes
- **Reason**: Authenticity and trust

### Writing Rules

#### Active Voice
- **Rule**: Always use active voice
- ✅ "We build AI solutions"
- ❌ "AI solutions are built"

#### Present Tense
- **Rule**: Use present tense for immediacy
- ✅ "Our AI automates workflows"
- ❌ "Our AI will automate"

#### Second Person
- **Rule**: Use "you" and "we"
- ✅ "You can save 10 hours"
- ❌ "Users can save 10 hours"

---

## ♿ Accessibility Rules

### Non-Negotiable

#### WCAG 2.1 AA Compliance
- **Rule**: All content must meet WCAG 2.1 AA standards
- **Test**: Use automated tools + manual testing
- **Minimum**: 4.5:1 contrast ratio

#### Keyboard Navigation
- **Rule**: All interactive elements must be keyboard accessible
- **Test**: Tab through entire site
- **Focus**: Always visible focus indicator

#### Touch Targets
- **Minimum**: 44x44px
- **Spacing**: 24px between targets
- **Never**: Smaller than 40x40px

### Focus Management

#### Focus Indicators
- **Rule**: Never remove focus indicators
- **Style**: 2px solid, 2px offset, brand purple
- **Exception**: Only with alternative focus method

#### Skip Links
- **Rule**: Provide skip link for main content
- **Placement**: Top of page, visible on focus
- **Purpose**: Keyboard users skip navigation

---

## 🚫 Universal Don'ts

### Design Don'ts
- ❌ Don't use pure black (#000000)
- ❌ Don't use pure white (#FFFFFF) for backgrounds
- ❌ Don't use arbitrary spacing
- ❌ Don't use more than 2 gradients per page
- ❌ Don't create more than one primary CTA per section
- ❌ Don't use stock business photos
- ❌ Don't use AI-generated illustrations
- ❌ Don't remove focus indicators
- ❌ Don't ignore touch target sizes
- ❌ Don't use animation for decoration only

### Development Don'ts
- ❌ Don't hardcode values
- ❌ Don't use inline styles
- ❌ Don't create one-off components
- ❌ Don't ignore accessibility
- ❌ Don't skip testing
- ❌ Don't use px for fonts (use rem)
- ❌ Don't mix typefaces
- ❌ Don't use low-contrast text

### Content Don'ts
- ❌ Don't use jargon without explanation
- ❌ Don't make unrealistic promises
- ❌ Don't use ALL CAPS for emphasis
- ❌ Don't use excessive punctuation!!!
- ❌ Don't be negative or pessimistic
- ❌ Don't blame users for errors
- ❌ Don't use corporate buzzwords
- ❌ Don't write walls of text

---

## ✅ Universal Do's

### Design Do's
- ✅ Use design tokens for everything
- ✅ Follow the 8px spacing grid
- ✅ Maintain consistent border radius
- ✅ Test in both dark and light themes
- ✅ Use whitespace generously
- ✅ Prioritize readability
- ✅ Keep designs clean and minimal

### Development Do's
- ✅ Use semantic HTML
- ✅ Write accessible code
- ✅ Test on multiple devices
- ✅ Optimize performance
- ✅ Document your code
- ✅ Use version control
- ✅ Follow naming conventions

### Content Do's
- ✅ Write in active voice
- ✅ Use second person (you/we)
- ✅ Keep sentences short
- ✅ Focus on benefits
- ✅ Be authentic
- ✅ Show empathy
- ✅ Provide clear next steps

---

## 🔍 Design Review Checklist

Before any design goes live:

### Visual
- [ ] Follows 8px spacing grid
- [ ] Uses design tokens (no hardcoded values)
- [ ] Maximum 2 gradients per page
- [ ] Maximum 1 primary CTA per section
- [ ] No pure black/white
- [ ] Consistent border radius
- [ ] Proper typography hierarchy
- [ ] No more than 2 typefaces

### Accessibility
- [ ] WCAG 2.1 AA compliant
- [ ] 4.5:1 contrast minimum
- [ ] Keyboard navigable
- [ ] Focus indicators visible
- [ ] Touch targets 44x44px minimum
- [ ] Screen reader tested

### Content
- [ ] Active voice
- [ ] Present tense
- [ ] Second person (you/we)
- [ ] No jargon
- [ ] Clear CTA
- [ ] No stock photos
- [ ] No AI-generated content

### Performance
- [ ] Images optimized
- [ ] CSS minified
- [ ] Fonts loaded efficiently
- [ ] No layout shifts
- [ ] Fast load time

---

## 📊 Design Decision Framework

When making design decisions, ask:

1. **Does it follow the 8px grid?**
2. **Does it use design tokens?**
3. **Is it accessible (WCAG AA)?**
4. **Is it necessary?** (Can we remove it?)
5. **Does it align with brand values?**
6. **Is it consistent with existing patterns?**
7. **Will it scale?**
8. **Is it performant?**

If you answer "no" to any question, reconsider the design.

---

## 🎯 Design Principles Priority

When principles conflict, prioritize in this order:

1. **Accessibility** (WCAG 2.1 AA)
2. **Usability** (Clear, intuitive, functional)
3. **Consistency** (Follows design system)
4. **Brand** (Aligns with brand identity)
5. **Aesthetics** (Looks great)
6. **Innovation** (New and creative)

---

**Last Updated**: Sprint 1 - Task 1.1
**Version**: 1.0.0
**Status**: ✅ Active - Non-Negotiable