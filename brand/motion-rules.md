# EFFELIX AI INNOVATIONS - Motion Rules

> **Version 1.0.0**
> Exact timing and specifications for all animations and transitions.

---

## 📋 Table of Contents

- [Motion Philosophy](#motion-philosophy)
- [Timing Standards](#timing-standards)
- [Easing Functions](#easing-functions)
- [Hover Animations](#hover-animations)
- [Button Animations](#button-animations)
- [Card Animations](#card-animations)
- [Navigation Animations](#navigation-animations)
- [Hero Animations](#hero-animations)
- [Section Reveal](#section-reveal)
- [Page Transitions](#page-transitions)
- [Loading States](#loading-states)
- [Micro-interactions](#micro-interactions)

---

## 🎬 Motion Philosophy

### Purpose-Driven Animation
Every animation must serve a purpose:
- **Feedback**: Acknowledge user actions
- **Guidance**: Direct user attention
- **Delight**: Create premium feel
- **Continuity**: Maintain spatial awareness

### Animation Principles
1. **Subtle**: Animations should enhance, not distract
2. **Fast**: Keep durations short (under 400ms)
3. **Smooth**: Use appropriate easing curves
4. **Consistent**: Same animation for same action
5. **Respectful**: Honor user preferences (reduced motion)

### When NOT to Animate
- ❌ Decoration only
- ❌ To show off
- ❌ On every element
- ❌ Without clear purpose
- ❌ When it slows down interaction

---

## ⏱️ Timing Standards

### Duration Scale

```css
--duration-instant: 100ms;   /* Micro-interactions */
--duration-fast: 200ms;      /* Hover states */
--duration-normal: 300ms;    /* Standard transitions */
--duration-slow: 400ms;      /* Page transitions */
--duration-slower: 600ms;    /* Scroll reveal */
--duration-slowest: 800ms;   /* Complex animations */
```

### Usage by Context

| Context | Duration | Easing |
|---------|----------|--------|
| Hover (buttons, links) | 200ms | ease-out |
| Hover (cards) | 250ms | ease-out |
| Click/Active | 150ms | ease-out |
| Focus states | 150ms | ease-in-out |
| Page transition | 300-400ms | ease-in-out |
| Scroll reveal | 400-600ms | ease-out |
| Stagger children | 100ms delay each | ease-out |
| Loading spinner | 600-800ms loop | linear |
| Modal open | 300ms | ease-out |
| Modal close | 200ms | ease-in |
| Dropdown open | 200ms | ease-out |
| Toast notification | 300ms | ease-in-out |

---

## 🎢 Easing Functions

### Approved Easing Curves

#### Default (Material Design)
```css
cubic-bezier(0.4, 0, 0.2, 1)
```
- **Use for**: Most transitions
- **Feel**: Smooth, natural
- **Duration**: 200-300ms

#### Ease Out (Entrance)
```css
cubic-bezier(0, 0, 0.2, 1)
```
- **Use for**: Elements entering screen
- **Feel**: Quick start, smooth end
- **Duration**: 300-400ms

#### Ease In (Exit)
```css
cubic-bezier(0.4, 0, 1, 1)
```
- **Use for**: Elements leaving screen
- **Feel**: Slow start, quick end
- **Duration**: 200-300ms

#### Bounce (Special)
```css
cubic-bezier(0.34, 1.56, 0.64, 1)
```
- **Use for**: Success states, celebrations
- **Feel**: Playful, energetic
- **Duration**: 300-400ms
- **Caution**: Use sparingly

### Prohibited Easing
- ❌ `linear` (except spinners)
- ❌ `ease` (too generic)
- ❌ Custom curves without approval
- ❌ Bounce on everything

---

## 🖱️ Hover Animations

### Button Hover

#### Primary Button
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - background-color: 250ms
  - box-shadow: 250ms
  - transform: translateY(-1px): 250ms
```

#### Secondary Button
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - background-color: 250ms
  - border-color: 250ms
  - box-shadow: 250ms
  - transform: translateY(-1px): 250ms
```

#### Ghost Button
```css
Duration: 200ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - background-color: 200ms
  - color: 200ms
  - NO transform (too subtle)
```

#### WhatsApp Button
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - background-color: 250ms
  - box-shadow: 250ms
  - transform: translateY(-1px): 250ms
```

### Link Hover

#### Text Link
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - color: 250ms
  - underline width: 250ms (0 to 100%)
```

### Icon Hover
```css
Duration: 200ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - color: 200ms
  - transform: scale(1.1): 200ms (optional)
```

---

## 🔘 Button Animations

### Button States

#### Default → Hover
```css
Duration: 250ms
Transform: translateY(-1px)
Shadow: Increase by one level
Background: Lighten
```

#### Hover → Active
```css
Duration: 150ms
Transform: translateY(0) (return to default)
Shadow: Decrease
```

#### Default → Focus
```css
Duration: 150ms
Outline: 2px solid brand purple
Outline offset: 2px
```

#### Default → Disabled
```css
Duration: 200ms
Opacity: 0.5
Cursor: not-allowed
Pointer events: none
```

#### Loading State
```css
Spinner: 600ms linear infinite
Text: Fade out (200ms)
Spinner: Fade in (200ms)
```

### Button Press Effect
```css
Duration: 100ms
Transform: scale(0.98)
Feedback: Immediate response
```

---

## 🃏 Card Animations

### Card Hover

#### Service Card
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - transform: translateY(-4px): 250ms
  - box-shadow: 250ms (increase one level)
  - border-color: 250ms (brand purple 30%)
  - ::before (gradient line): opacity 0→1, 250ms
```

#### Feature Card
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - transform: translateY(-2px): 250ms
  - box-shadow: 250ms
  - background-color: 250ms (to elevated)
  - border-color: 250ms
```

#### Glass Card
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - transform: translateY(-2px): 250ms
  - box-shadow: 250ms (glass-lg)
  - border-color: 250ms (stronger)
  - backdrop-filter: NO CHANGE
```

#### Demo Card
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - transform: translateY(-2px): 250ms
  - box-shadow: 250ms
```

#### Pricing Card
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - transform: translateY(-4px): 250ms
  - box-shadow: 250ms
  - Featured card: shadow increases to brand-md
```

### Card Active State
```css
Duration: 100ms
Transform: scale(0.98)
Feedback: Press effect
```

---

## 🧭 Navigation Animations

### Navigation Bar

#### Scroll Effect
```css
Trigger: Scroll > 50px
Duration: 300ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - background: transparent → glass-nav
  - backdrop-filter: blur(0) → blur(20px)
  - box-shadow: none → shadow-sm
  - height: 64px → 64px (no change)
```

#### Mobile Menu Open
```css
Duration: 300ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - transform: translateX(100%) → translateX(0)
  - opacity: 0 → 1
  - backdrop-filter: blur(0) → blur(20px)
```

#### Mobile Menu Close
```css
Duration: 250ms
Easing: cubic-bezier(0.4, 0, 1, 1)
Properties:
  - transform: translateX(0) → translateX(100%)
  - opacity: 1 → 0
```

#### Dropdown Menu
```css
Duration: 200ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Properties:
  - opacity: 0 → 1
  - transform: translateY(-8px) → translateY(0)
  - Stagger children: 50ms delay each
```

### Theme Toggle
```css
Duration: 300ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - Icon: rotate 180deg
  - Background: transition color
  - Smooth crossfade
```

---

## 🦸 Hero Animations

### Hero Entrance

#### Headline
```css
Animation: slide-up
Duration: 600ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Delay: 0ms (immediate)
Properties:
  - opacity: 0 → 1
  - transform: translateY(30px) → translateY(0)
```

#### Subheadline
```css
Animation: slide-up
Duration: 600ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Delay: 100ms
Properties:
  - opacity: 0 → 1
  - transform: translateY(20px) → translateY(0)
```

#### CTA Buttons
```css
Animation: slide-up
Duration: 600ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Delay: 200ms
Properties:
  - opacity: 0 → 1
  - transform: translateY(20px) → translateY(0)
```

#### Background Gradient
```css
Animation: subtle-pulse
Duration: 8000ms (8 seconds)
Easing: ease-in-out
Loop: infinite
Properties:
  - opacity: 0.8 → 1 → 0.8
  - Very subtle, barely noticeable
```

### Hero Scroll Effect
```css
Trigger: Scroll down
Duration: 400ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - Headline: translateY(-20px), opacity 1→0.8
  - Background: scale(1) → scale(1.05)
  - Parallax: translateY at 0.5 speed
```

---

## 📜 Section Reveal

### Scroll Reveal Animation

#### Standard Reveal
```css
Trigger: Element 20% in viewport
Animation: slide-up
Duration: 600ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Properties:
  - opacity: 0 → 1
  - transform: translateY(30px) → translateY(0)
```

#### Stagger Children
```css
Duration per child: 600ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Delay between children: 100ms
Example:
  - Child 1: delay 0ms
  - Child 2: delay 100ms
  - Child 3: delay 200ms
  - Child 4: delay 300ms
  - Max: 8 children
```

#### Reveal Variations
```css
Fade: opacity only, 400ms
Slide Up: translateY(30px), 600ms
Slide Down: translateY(-30px), 600ms
Slide Left: translateX(30px), 600ms
Slide Right: translateX(-30px), 600ms
Scale: scale(0.95) → scale(1), 500ms
```

### Section Transitions
```css
Duration: 600ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Trigger: 10-20% before element enters viewport
One-time: Animate only once per session
```

---

## 🔄 Page Transitions

### Page Load

#### Initial Load
```css
Animation: fade-in
Duration: 400ms
Easing: cubic-bezier(0, 0, 0.2, 1)
Properties:
  - opacity: 0 → 1
  - No transform (keep simple)
```

#### Page Transition (SPA)
```css
Exit (current page):
  Duration: 200ms
  Easing: cubic-bezier(0.4, 0, 1, 1)
  Properties: opacity 1→0, translateY(0)→translateY(-10px)

Enter (new page):
  Duration: 300ms
  Easing: cubic-bezier(0, 0, 0.2, 1)
  Properties: opacity 0→1, translateY(10px)→translateY(0)
  Delay: 100ms after exit starts
```

### Smooth Scroll
```css
Behavior: smooth
Duration: 600ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Offset: Account for sticky header (64px)
```

---

## ⏳ Loading States

### Spinner
```css
Animation: spin
Duration: 600ms
Easing: linear
Iteration: infinite
Properties:
  - transform: rotate(0deg) → rotate(360deg)
  - Border: 2px solid rgba(255,255,255,0.3)
  - Border-top: 2px solid white
  - Border-radius: 50%
```

### Skeleton Screen
```css
Animation: shimmer
Duration: 1500ms
Easing: ease-in-out
Iteration: infinite
Properties:
  - Background: linear-gradient
  - Background-position: -1000px → 1000px
  - Opacity: 0.5
```

### Progress Bar
```css
Animation: progress
Duration: 2000ms (example)
Easing: ease-out
Properties:
  - Width: 0% → 100%
  - Smooth acceleration then deceleration
```

### Button Loading
```css
Duration: 200ms
Properties:
  - Text: fade out
  - Spinner: fade in
  - Cursor: wait
  - Pointer events: none
```

---

## ✨ Micro-interactions

### Form Inputs

#### Focus
```css
Duration: 150ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - border-color: default → brand purple
  - box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.1)
```

#### Error
```css
Duration: 200ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - border-color: brand purple → error red
  - box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1)
  - Shake: translateX(-5px, 5px) (optional)
```

#### Success
```css
Duration: 200ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - border-color: brand purple → success green
  - box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1)
  - Checkmark: scale 0→1 with bounce
```

### Toggle/Switch
```css
Duration: 200ms
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Properties:
  - Background: 200ms
  - Circle: translateX 200ms
  - Shadow: 200ms
```

### Checkbox/Radio
```css
Duration: 150ms
Easing: cubic-bezier(0.34, 1.56, 0.64, 1)
Properties:
  - Checkmark: scale 0→1 (bounce)
  - Border: 150ms
  - Background: 150ms
```

### Toast Notifications
```css
Enter:
  Duration: 300ms
  Easing: cubic-bezier(0, 0, 0.2, 1)
  Properties: slide-in-right, opacity 0→1

Exit:
  Duration: 250ms
  Easing: cubic-bezier(0.4, 0, 1, 1)
  Properties: slide-out-right, opacity 1→0
```

### Tooltip
```css
Enter:
  Duration: 200ms
  Easing: cubic-bezier(0, 0, 0.2, 1)
  Properties: opacity 0→1, translateY(4px)→translateY(0)

Exit:
  Duration: 150ms
  Easing: cubic-bezier(0.4, 0, 1, 1)
  Properties: opacity 1→0
```

---

## 🚫 Animation Don'ts

### Never Animate
- ❌ Layout properties (width, height, top, left)
- ❌ More than 3 properties simultaneously
- ❌ Without purpose
- ❌ On page load (except critical content)
- ❌ When user has prefers-reduced-motion

### Never Use
- ❌ Duration > 1000ms
- ❌ Linear easing (except spinners)
- ❌ Bounce on everything
- ❌ Flash effects
- ❌ Seizure-inducing patterns

---

## ✅ Animation Do's

### Always Do
- ✅ Use transform and opacity (GPU accelerated)
- ✅ Keep durations under 400ms
- ✅ Use appropriate easing
- ✅ Test with reduced motion
- ✅ Provide instant fallback
- ✅ Animate one thing at a time
- ✅ Use stagger for lists
- ✅ Respect user preferences

### Performance
- ✅ Use `will-change` sparingly
- ✅ Animate `transform` and `opacity` only
- ✅ Avoid animating `box-shadow` on mobile
- ✅ Test on low-end devices
- ✅ Use `requestAnimationFrame` for JS animations

---

## 🎯 Animation Checklist

Before implementing any animation:

- [ ] Has clear purpose?
- [ ] Duration appropriate (200-400ms)?
- [ ] Easing curve correct?
- [ ] GPU accelerated (transform/opacity)?
- [ ] Works with reduced motion?
- [ ] Tested on mobile?
- [ ] Not distracting?
- [ ] Consistent with existing patterns?
- [ ] Performance tested?
- [ ] Accessible (no seizures)?

---

## 📱 Mobile Considerations

### Reduced Motion
- Shorter durations (50% faster)
- Simpler animations
- Skip non-essential animations

### Performance
- Avoid box-shadow animations
- Limit simultaneous animations
- Use transform only
- Test on low-end devices

### Touch Feedback
- Immediate response (100-150ms)
- Clear visual feedback
- No hover states (use active)

---

## 🧪 Testing

### Devices to Test
- [ ] Desktop (Chrome, Firefox, Safari)
- [ ] Tablet (iPad, Android)
- [ ] Mobile (iOS, Android)
- [ ] Low-end device (if possible)

### Preferences to Test
- [ ] prefers-reduced-motion: reduce
- [ ] prefers-contrast: high
- [ ] High contrast mode (Windows)

### Performance Metrics
- [ ] 60fps maintained
- [ ] No jank or stuttering
- [ ] Fast interaction response
- [ ] Smooth scrolling

---

## 📚 Animation Library

### Recommended
- **CSS Animations**: For simple transitions
- **GSAP**: For complex sequences
- **Framer Motion**: For React components
- **AOS/ScrollReveal**: For scroll animations

### Implementation
```css
/* CSS-first approach */
.transition {
  transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* JavaScript for complex sequences */
// Use requestAnimationFrame
// Use Intersection Observer for scroll
```

---

**Last Updated**: Sprint 1 - Task 1.1
**Version**: 1.0.0
**Status**: ✅ Active