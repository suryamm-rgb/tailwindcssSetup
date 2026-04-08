# Styles Directory

This directory contains the custom CSS styles for the Pattem Group website, organized for Tailwind CSS v4.

## Directory Structure

```
styles/
├── base/
│   ├── tokens.css      # Design tokens (colors, typography, spacing, etc.)
│   ├── reset.css       # CSS reset and base styles
│   └── typography.css  # Heading and text styles
├── components/
│   ├── buttons.css     # Button styles and variants
│   ├── cards.css       # Card components
│   ├── forms.css       # Form inputs and controls
│   └── badges.css      # Badges, tags, and status indicators
├── utilities/
│   ├── animations.css  # Keyframes, transitions, and animation classes
│   └── layout.css      # Container, grid, flex, and spacing utilities
├── index.css           # Main entry point (imports all styles)
└── README.md           # This file
```

## Usage

### In Your `globals.css`

```css
@import 'tailwindcss';
@import './styles/index.css';

/* Your additional custom styles */
```

### Or Import Individual Files

```css
@import 'tailwindcss';
@import './styles/base/tokens.css';
@import './styles/components/buttons.css';
/* ... only what you need */
```

## Design Tokens

All design values are defined as CSS custom properties in `base/tokens.css`:

### Colors

```css
/* Primary Brand */
var(--color-primary-500)    /* Main brand color */
var(--color-primary-100)    /* Light tint */
var(--color-primary-900)    /* Dark shade */

/* Semantic Colors */
var(--color-success)
var(--color-warning)
var(--color-error)
var(--color-info)

/* Neutrals */
var(--color-neutral-50)     /* Lightest */
var(--color-neutral-950)    /* Darkest */
```

### Typography

```css
/* Font Sizes (fluid/responsive) */
var(--text-sm)
var(--text-base)
var(--text-lg)
var(--text-xl)
var(--text-2xl)
/* ... up to text-8xl */

/* Font Weights */
var(--font-normal)
var(--font-medium)
var(--font-semibold)
var(--font-bold)
```

### Spacing

```css
var(--space-1)    /* 0.25rem */
var(--space-2)    /* 0.5rem */
var(--space-4)    /* 1rem */
var(--space-8)    /* 2rem */
/* ... up to space-96 */
```

## Component Classes

### Buttons

```html
<!-- Primary Button -->
<button class="btn btn-primary">Click me</button>

<!-- Sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary btn-lg">Large</button>

<!-- Variants -->
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-outline">Outline</button>
<button class="btn btn-ghost">Ghost</button>
<button class="btn btn-destructive">Delete</button>

<!-- Icon Button -->
<button class="btn btn-icon btn-primary">
  <svg>...</svg>
</button>
```

### Cards

```html
<!-- Basic Card -->
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Title</h3>
  </div>
  <div class="card-body">
    <p class="card-description">Content here</p>
  </div>
  <div class="card-footer">Footer</div>
</div>

<!-- Variants -->
<div class="card card-elevated">...</div>
<div class="card card-interactive">...</div>
<div class="card card-dark">...</div>
```

### Forms

```html
<form class="form">
  <div class="form-group">
    <label class="form-label form-label-required">Email</label>
    <input type="email" class="form-input" placeholder="you@example.com" />
    <span class="form-helper">We'll never share your email.</span>
  </div>

  <div class="form-group">
    <label class="form-label">Message</label>
    <textarea class="form-input form-textarea"></textarea>
  </div>

  <div class="form-check">
    <input type="checkbox" class="form-checkbox" id="agree" />
    <label class="form-check-label" for="agree">I agree</label>
  </div>
</form>
```

### Badges

```html
<span class="badge badge-primary">New</span>
<span class="badge badge-success">Active</span>
<span class="badge badge-error">Urgent</span>
<span class="badge badge-outline-primary">Outline</span>
<span class="badge badge-dot">With dot</span>
```

## Typography Classes

```html
<!-- Headings -->
<h1 class="heading-1">Main Title</h1>
<h2 class="heading-2">Section Title</h2>
<h3 class="heading-3">Subsection</h3>

<!-- Body Text -->
<p class="body-lg">Large body text</p>
<p class="body-base">Normal body text</p>
<p class="body-sm">Small body text</p>

<!-- Special Text -->
<p class="text-lead">Lead paragraph for intros</p>
<span class="text-overline">Overline Text</span>
<span class="text-caption">Caption or helper</span>
<code class="text-code">inline code</code>

<!-- Utilities -->
<h1 class="heading-1 text-gradient">Gradient Text</h1>
<p class="line-clamp-2">Text that truncates after 2 lines...</p>
```

## Animation Classes

```html
<!-- Entrance Animations -->
<div class="animate-fade-in">Fades in</div>
<div class="animate-fade-in-up">Fades in and slides up</div>
<div class="animate-scale-in">Scales in</div>

<!-- Continuous Animations -->
<div class="animate-spin">Spinning</div>
<div class="animate-pulse">Pulsing</div>
<div class="animate-bounce">Bouncing</div>
<div class="animate-float">Floating</div>

<!-- Skeleton Loading -->
<div class="skeleton skeleton-title"></div>
<div class="skeleton skeleton-text"></div>
<div class="skeleton skeleton-image"></div>

<!-- Hover Effects -->
<div class="hover-lift">Lifts on hover</div>
<div class="hover-scale">Scales on hover</div>
<a class="hover-underline">Animated underline</a>

<!-- Animation Delays (for staggering) -->
<div class="animate-fade-in-up delay-100">First</div>
<div class="animate-fade-in-up delay-200">Second</div>
<div class="animate-fade-in-up delay-300">Third</div>
```

## Layout Utilities

```html
<!-- Containers -->
<div class="container">Max-width container</div>
<div class="container-fluid">Full-width with padding</div>
<div class="container-narrow">Narrow for text content</div>

<!-- Sections -->
<section class="section">Standard section padding</section>
<section class="section-lg">Large section padding</section>

<!-- Grid -->
<div class="grid-2">Two columns</div>
<div class="grid-3">Three columns</div>
<div class="grid-4">Four columns</div>
<div class="grid-auto">Auto-fit columns</div>

<!-- Flex -->
<div class="flex-center">Centered content</div>
<div class="flex-between">Space between</div>

<!-- Stack (vertical spacing) -->
<div class="stack">
  <div>Item 1</div>
  <div>Item 2</div>
</div>

<!-- Responsive Visibility -->
<div class="hide-mobile">Hidden on mobile</div>
<div class="show-desktop-only">Desktop only</div>
```

## Dark Mode

The styles support both automatic (system preference) and manual dark mode:

```html
<!-- Manual toggle -->
<html data-theme="dark">
  <!-- Dark mode styles applied -->
</html>
```

## Customizing

To customize the design tokens, edit `base/tokens.css`:

```css
@theme {
  /* Override brand colors */
  --color-primary-500: oklch(0.55 0.2 260);

  /* Change fonts */
  --font-sans: 'Your Font', sans-serif;
}
```

## Best Practices

1. **Use design tokens** - Always use `var(--token-name)` instead of hardcoded values
2. **Combine with Tailwind** - These classes work alongside Tailwind utility classes
3. **Responsive first** - Components are mobile-first by default
4. **Accessibility** - Use semantic HTML and proper ARIA attributes
5. **Dark mode** - Test components in both light and dark modes

## Examples

See the component examples in `/src/components/` for real-world usage patterns.
