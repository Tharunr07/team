# EFFELIX AI INNOVATIONS - Brand Assets

> **Version 1.0.0**
> Brand asset repository and guidelines.

---

## 📁 Folder Structure

```
brand/
├── logo/                  # Logo files
│   ├── README.md         # Logo usage guidelines
│   ├── effelix-logo.svg  # Primary logo (vector)
│   ├── effelix-logo.png  # Primary logo (raster)
│   ├── effelix-icon.svg  # Icon only (favicon)
│   └── effelix-icon.png  # Icon only (raster)
│
├── favicon/              # Favicon files
│   ├── README.md         # Favicon specifications
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon-48x48.png
│   ├── apple-touch-icon.png (180x180)
│   └── android-chrome-*.png (various sizes)
│
├── social/               # Social media assets
│   ├── README.md         # Social media guidelines
│   ├── og-image.png      # Open Graph (1200x630)
│   ├── twitter-card.png  # Twitter Card (1200x600)
│   └── social-preview.jpg # Generic social preview
│
├── brand-guidelines.md   # Brand voice, tone, writing rules
├── design-rules.md       # Design rules and constraints
├── motion-rules.md       # Animation specifications
└── naming-conventions.md # Naming patterns
```

---

## 📋 Asset Specifications

### Logo Files

#### Primary Logo (effelix-logo.svg)
- **Format**: SVG (vector)
- **Usage**: Website header, marketing materials
- **Min width**: 120px
- **Clear space**: Equal to logo height on all sides
- **Background**: Works on dark and light

#### Logo Icon (effelix-icon.svg)
- **Format**: SVG (vector)
- **Usage**: Favicon, app icon, small spaces
- **Size**: 32x32px minimum
- **Background**: Works on dark and light

### Favicon Files

#### Standard Favicon
- **Sizes**: 16x16, 32x32, 48x48
- **Format**: PNG
- **Usage**: Browser tabs, bookmarks

#### Apple Touch Icon
- **Size**: 180x180px
- **Format**: PNG
- **Usage**: iOS home screen, Safari

#### Android Chrome
- **Sizes**: 192x192, 512x512
- **Format**: PNG
- **Usage**: Android home screen, PWA

### Social Media Images

#### Open Graph (og-image.png)
- **Size**: 1200x630px
- **Format**: PNG or JPG
- **Usage**: Facebook, LinkedIn, Slack previews
- **Content**: Logo + tagline on brand background

#### Twitter Card (twitter-card.png)
- **Size**: 1200x600px (or 1200x630)
- **Format**: PNG or JPG
- **Usage**: Twitter link previews
- **Content**: Logo + tagline on brand background

---

## 🎨 Brand Colors

### Primary Colors
```css
Brand Purple: #8b5cf6
Deep Violet: #6d28d9
Bronze: #d4a574
Dark Graphite: #0d0d12
White: #ffffff
```

### Usage
- **Logo**: Brand purple on transparent
- **Favicon**: Brand purple on transparent
- **Social**: Brand purple gradient background
- **Text**: White on dark, dark on light

---

## 📏 Logo Usage Rules

### Do's
- ✅ Use provided logo files
- ✅ Maintain clear space
- ✅ Use on approved backgrounds
- ✅ Scale proportionally
- ✅ Use SVG when possible

### Don'ts
- ❌ Don't change logo colors
- ❌ Don't stretch or distort
- ❌ Don't add effects (shadows, gradients)
- ❌ Don't place on busy backgrounds
- ❌ Don't use low-resolution versions
- ❌ Don't recreate or modify logo

### Clear Space
- Minimum clear space = height of logo icon
- Never crowd logo with other elements
- Logo should be the focal point

---

## 🖼️ Image Specifications

### File Formats
- **SVG**: Vector logos, icons (preferred)
- **PNG**: Images with transparency
- **JPG**: Photos, complex images
- **WebP**: Web-optimized (preferred for web)

### Resolution
- **Vector (SVG)**: Any size, scalable
- **Raster (PNG/JPG)**: 2x resolution for retina
- **Minimum**: 72 DPI for web
- **Maximum**: 500KB per file

### Compression
- Use WebP format for web (smaller file size)
- Optimize PNG with TinyPNG or similar
- Compress JPG to 80-90% quality
- Use lazy loading for images below fold

---

## 📱 Social Media Guidelines

### Profile Pictures
- **Size**: 400x400px minimum
- **Format**: PNG or JPG
- **Content**: Logo icon centered
- **Background**: Brand purple or transparent

### Cover Photos
- **Facebook**: 851x315px
- **Twitter**: 1500x500px
- **LinkedIn**: 1128x191px
- **YouTube**: 2560x1440px (safe area 1546x423)

### Post Images
- **Square**: 1080x1080px
- **Portrait**: 1080x1350px
- **Landscape**: 1200x630px
- **Stories**: 1080x1920px

---

## 🎯 Asset Organization

### Naming Convention
```
[brand]-[asset]-[size].[format]

Examples:
effelix-logo.svg
effelix-logo-dark.svg
effelix-icon-32x32.png
favicon-16x16.png
og-image-1200x630.png
```

### Version Control
- Keep original/master files
- Use version numbers if updating
- Don't overwrite original files
- Document changes in README

### Backup
- Store in cloud storage
- Keep local copies
- Version control for SVGs
- Regular backups

---

## 🔧 Implementation

### HTML Favicon
```html
<link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/brand/favicon/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/brand/favicon/apple-touch-icon.png">
```

### Open Graph
```html
<meta property="og:image" content="https://effelix.com/brand/social/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
```

### Twitter Card
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://effelix.com/brand/social/twitter-card.png">
```

---

## 📦 Asset Checklist

### Required Assets
- [ ] Primary logo (SVG)
- [ ] Logo icon (SVG)
- [ ] Favicon 16x16
- [ ] Favicon 32x32
- [ ] Apple touch icon 180x180
- [ ] Open Graph image 1200x630
- [ ] Twitter card 1200x600

### Optional Assets
- [ ] Logo variations (light/dark)
- [ ] Logo with tagline
- [ ] Logo with icon only
- [ ] Animated logo (if needed)
- [ ] Social media covers
- [ ] Email signature logo

---

## 🚫 Asset Don'ts

### Don't
- ❌ Use low-resolution images
- ❌ Stretch or distort logos
- ❌ Change brand colors
- ❌ Add effects to logos
- ❌ Use stock photos as logo
- ❌ Use AI-generated logos
- ❌ Use raster formats for logos (use SVG)
- ❌ Exceed 500KB per file
- ❌ Use JPG for logos (use PNG/SVG)

---

## ✅ Asset Do's

### Do
- ✅ Use SVG for logos and icons
- ✅ Optimize all images for web
- ✅ Maintain brand colors exactly
- ✅ Keep clear space around logo
- ✅ Test on different backgrounds
- ✅ Provide multiple sizes
- ✅ Use WebP when possible
- ✅ Document all assets
- ✅ Version control important files

---

## 📞 Asset Requests

### How to Request New Assets
1. Specify use case
2. Provide dimensions
3. Specify format (SVG, PNG, JPG)
4. Provide context (where used)
5. Submit to design team

### Asset Approval Process
1. Design team creates asset
2. Review against brand guidelines
3. Test in context
4. Approve and add to repository
5. Update documentation
6. Communicate to team

---

## 🔍 Quality Checklist

Before using any brand asset:

- [ ] Uses correct brand colors?
- [ ] High resolution (no pixelation)?
- [ ] Proper file format (SVG for vectors)?
- [ ] Optimized for web (< 500KB)?
- [ ] Clear space maintained?
- [ ] Works on intended background?
- [ ] Follows logo usage rules?
- [ ] Approved by design team?

---

**Last Updated**: Sprint 1 - Task 1.1
**Version**: 1.0.0
**Status**: ✅ Active