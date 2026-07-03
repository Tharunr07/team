# EFFELIX AI INNOVATIONS - Social Media Guidelines

> **Version 1.0.0**
> Social media asset specifications and usage guidelines.

---

## 📋 Social Media Files

### Open Graph Image
- **File**: `og-image.png`
- **Size**: 1200x630px
- **Usage**: Facebook, LinkedIn, Slack, Discord link previews
- **Format**: PNG or JPG
- **Max size**: 500KB

### Twitter Card
- **File**: `twitter-card.png`
- **Size**: 1200x600px (or 1200x630px)
- **Usage**: Twitter/X link previews
- **Format**: PNG or JPG
- **Max size**: 500KB

### Social Preview
- **File**: `social-preview.jpg`
- **Size**: 1200x630px
- **Usage**: Generic social media previews
- **Format**: JPG (smaller file size)
- **Max size**: 500KB

---

## 🎨 Design Specifications

### Open Graph Image (og-image.png)

#### Layout
- **Background**: Brand gradient (dark graphite to brand purple)
- **Logo**: Primary logo, centered or left-aligned
- **Tagline**: "Making AI practical and affordable for growing businesses"
- **Text**: White, clean typography

#### Composition
```
┌────────────────────────────────────┐
│                                    │
│   [Logo]                           │
│                                    │
│   Making AI practical and          │
│   affordable for growing           │
│   businesses                       │
│                                    │
│   effelix.com                      │
│                                    │
└────────────────────────────────────┘
```

#### Specifications
- **Background**: Gradient from #0d0d12 to #6d28d9
- **Logo size**: 200-250px width
- **Tagline**: 24-28px, white, Inter font
- **URL**: 16px, muted white, bottom
- **Padding**: 80px all sides

### Twitter Card (twitter-card.png)

#### Layout
- **Aspect ratio**: 1.91:1 (landscape)
- **Background**: Same as Open Graph
- **Content**: Logo + tagline
- **Style**: Clean, minimal, professional

#### Specifications
- **Size**: 1200x600px (or 1200x630px)
- **Background**: Brand gradient
- **Logo**: 180-220px width
- **Tagline**: 22-26px
- **Padding**: 60px all sides

---

## 📐 Technical Specifications

### File Format
- **PNG**: Best quality, larger file size
- **JPG**: Good for photos, smaller file size
- **WebP**: Best compression (if supported)
- **Recommended**: PNG for graphics, JPG for photos

### Color Profile
- sRGB color space
- 8-bit color depth
- No CMYK (web only)

### Compression
- **Target**: < 500KB per file
- **Optimization**: Use TinyPNG, ImageOptim
- **Quality**: 80-90% for JPG
- **Method**: Lossless for PNG

### Resolution
- **Standard**: 72 DPI
- **Retina**: 144 DPI (2x)
- **Dimensions**: Fixed (1200x630, 1200x600)

---

## 🔧 HTML Implementation

### Open Graph (Facebook, LinkedIn, Slack)
```html
<meta property="og:title" content="Effelix AI Innovations">
<meta property="og:description" content="Making AI practical and affordable for growing businesses">
<meta property="og:image" content="https://effelix.com/brand/social/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="https://effelix.com">
<meta property="og:type" content="website">
```

### Twitter Card
```html
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@effelixai">
<meta name="twitter:title" content="Effelix AI Innovations">
<meta name="twitter:description" content="Making AI practical and affordable for growing businesses">
<meta name="twitter:image" content="https://effelix.com/brand/social/twitter-card.png">
<meta name="twitter:image:width" content="1200">
<meta name="twitter:image:height" content="600">
```

### Complete Example
```html
<head>
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://effelix.com/">
  <meta property="og:title" content="Effelix AI Innovations">
  <meta property="og:description" content="Making AI practical and affordable for growing businesses">
  <meta property="og:image" content="https://effelix.com/brand/social/og-image.png">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="https://effelix.com/">
  <meta name="twitter:title" content="Effelix AI Innovations">
  <meta name="twitter:description" content="Making AI practical and affordable for growing businesses">
  <meta name="twitter:image" content="https://effelix.com/brand/social/twitter-card.png">
</head>
```

---

## 📱 Platform Specifications

### Facebook
- **Image size**: 1200x630px (minimum 600x315px)
- **Aspect ratio**: 1.91:1
- **File size**: < 8MB
- **Format**: JPG or PNG
- **Text**: Max 125 characters in description

### LinkedIn
- **Image size**: 1200x627px (recommended 1200x630px)
- **Aspect ratio**: 1.91:1
- **File size**: < 5MB
- **Format**: JPG or PNG
- **Text**: Max 150 characters

### Twitter/X
- **Image size**: 1200x600px (summary_large_image)
- **Aspect ratio**: 2:1
- **File size**: < 5MB
- **Format**: JPG, PNG, GIF, WebP
- **Text**: Max 200 characters

### Slack
- **Image size**: 1200x630px
- **Aspect ratio**: 1.91:1
- **File size**: < 500KB recommended
- **Format**: JPG or PNG
- **Auto-preview**: Yes

### Discord
- **Image size**: 1200x630px
- **Aspect ratio**: 1.91:1
- **File size**: < 8MB
- **Format**: JPG, PNG, GIF
- **Auto-preview**: Yes

---

## 🎨 Design Guidelines

### Visual Style
- **Clean and minimal**: No clutter
- **Brand-aligned**: Use brand colors
- **Professional**: High-quality design
- **Consistent**: Same style across all platforms

### Typography
- **Font**: Inter (matches website)
- **Headline**: Bold, large
- **Body**: Regular, readable
- **Color**: White on dark background

### Colors
- **Background**: Brand gradient
- **Primary**: Brand purple (#8b5cf6)
- **Text**: White (#ffffff)
- **Accent**: Bronze (sparingly)

### Logo Usage
- **Position**: Centered or left-aligned
- **Size**: 200-250px width
- **Color**: White or brand purple
- **Clear space**: Maintain around logo

---

## 📝 Content Guidelines

### Title
- **Length**: 50-60 characters
- **Style**: Clear, descriptive
- **Example**: "Effelix AI Innovations - AI Solutions for Business"

### Description
- **Length**: 150-160 characters
- **Style**: Benefit-focused
- **Example**: "Making AI and digital technology practical and affordable for growing businesses. Transform your workflow today."

### Call-to-Action
- **Clear**: Tell users what to expect
- **Action-oriented**: "Learn more", "Get started"
- **Consistent**: Match website CTAs

---

## 🎯 Platform-Specific Guidelines

### Facebook
- **Best practices**:
  - Use high-quality images
  - Include logo for brand recognition
  - Keep text minimal
  - Test with Facebook Debugger

### LinkedIn
- **Best practices**:
  - Professional appearance
  - Clear value proposition
  - Business-focused imagery
  - Test with LinkedIn Post Inspector

### Twitter/X
- **Best practices**:
  - Bold, eye-catching design
  - Works at small size
  - Clear branding
  - Test with Twitter Card Validator

### Slack
- **Best practices**:
  - Clear and simple
  - Recognizable at small size
  - Professional appearance
  - Test in Slack directly

---

## 🔍 Testing

### Testing Tools
- **Facebook**: [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- **LinkedIn**: [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- **Twitter**: [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- **General**: [Open Graph Preview](https://www.opengraph.xyz/)

### Testing Checklist
- [ ] Image displays correctly?
- [ ] Title and description show?
- [ ] Link works properly?
- [ ] Looks good on mobile?
- [ ] Brand colors correct?
- [ ] Logo visible and clear?
- [ ] Text readable?
- [ ] File size optimized?

### Cache Clearing
Social media caches images. To force update:
- **Facebook**: Use Sharing Debugger → "Scrape Again"
- **LinkedIn**: Use Post Inspector → "Inspect"
- **Twitter**: Use Card Validator → "Preview Card"

---

## 📦 File Checklist

### Required Files
- [ ] og-image.png (1200x630px)
- [ ] twitter-card.png (1200x600px)
- [ ] social-preview.jpg (1200x630px)

### Optional Files
- [ ] og-image-square.jpg (1080x1080) - Instagram
- [ ] og-image-portrait.jpg (1080x1350) - Instagram
- [ ] og-image-facebook.jpg (1200x630) - Facebook specific
- [ ] og-image-linkedin.jpg (1200x627) - LinkedIn specific

---

## 🚫 Social Media Don'ts

### Don't
- ❌ Use low-resolution images
- ❌ Use stretched or distorted images
- ❌ Include too much text
- ❌ Use cluttered designs
- ❌ Use wrong aspect ratio
- ❌ Exceed file size limits
- ❌ Use stock photos
- ❌ Forget to test
- ❌ Use different styles per platform
- ❌ Forget to update cache after changes

---

## ✅ Social Media Do's

### Do
- ✅ Use correct dimensions
- ✅ Follow brand guidelines
- ✅ Test on all platforms
- ✅ Optimize file sizes
- ✅ Use high-quality images
- ✅ Include logo
- ✅ Keep design simple
- ✅ Use brand colors
- ✅ Clear cache after updates
- ✅ Monitor performance

---

## 📊 Performance Tracking

### Metrics to Track
- **Click-through rate (CTR)**
- **Engagement rate**
- **Impressions**
- **Shares**
- **Comments**

### A/B Testing
- Test different images
- Test different titles
- Test different descriptions
- Track performance
- Optimize based on data

---

## 🔄 Updating Social Images

### When to Update
- Website redesign
- Brand refresh
- New product launch
- Seasonal campaigns
- A/B testing

### How to Update
1. Create new image
2. Test on all platforms
3. Update HTML meta tags
4. Clear social media caches
5. Verify preview looks correct
6. Document changes

---

## 📞 Social Media Requests

### How to Request New Assets
1. Specify platform(s)
2. Provide dimensions
3. Specify content (logo, text, etc.)
4. Provide context
5. Submit to design team

### Approval Process
1. Design team creates asset
2. Review against guidelines
3. Test on platforms
4. Approve and add to repository
5. Update implementation
6. Clear caches
7. Document changes

---

## 🔍 Quality Checklist

Before using social media image:

- [ ] Correct dimensions?
- [ ] Correct aspect ratio?
- [ ] Brand colors used?
- [ ] Logo visible and clear?
- [ ] Text readable?
- [ ] File size optimized?
- [ ] Tested on platform?
- [ ] Meta tags implemented?
- [ ] Cache cleared?
- [ ] Preview looks correct?

---

## 📚 Platform Updates

### Facebook
- **OG image**: 1200x630px (required)
- **OG image (small)**: 600x315px (minimum)
- **Last updated**: 2024

### LinkedIn
- **OG image**: 1200x627px (recommended)
- **Last updated**: 2024

### Twitter/X
- **Summary card**: 1200x600px
- **Last updated**: 2024

### Slack
- **OG image**: 1200x630px
- **Last updated**: 2024

---

**Last Updated**: Sprint 1 - Task 1.1
**Version**: 1.0.0
**Status**: ✅ Active