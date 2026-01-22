# RNZ Brand

Centralized brand assets for RNZ - logos, badges, and sub-brands.

## Contents

- [RNZ Brand](#rnz-brand)
  - [Contents](#contents)
  - [Overview](#overview)
  - [CDN Reference](#cdn-reference)
  - [Structure](#structure)
  - [Usage](#usage)
    - [CDN (jsDelivr) - RECOMANDAT](#cdn-jsdelivr---recomandat)
    - [HTML (Local)](#html-local)
    - [React / Next.js](#react--nextjs)
    - [Tailwind CSS](#tailwind-css)
    - [WordPress](#wordpress)
  - [Versioning](#versioning)
  - [Updating Assets](#updating-assets)
  - [Contributing](#contributing)
  - [License](#license)

## Overview

This repository serves as the single source of truth for all RNZ brand assets. All projects should import from this repo to ensure consistent branding across all platforms.

## CDN Reference

| Asset | URL |
|-------|-----|
| Logo Black | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/logo/rnz-black.svg` |
| Logo White | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/logo/rnz-white.svg` |
| Logo Current | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/logo/rnz-current.svg` |
| RNZ Labs | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-labs.svg` |
| RNZ AI | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-ai.svg` |
| RNZ Web | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-web.svg` |
| RNZ Commerce | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-commerce.svg` |
| RNZ Infra | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-infra.svg` |
| Badge | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/badge/powered-by-rnz.svg` |
| Favicon | `https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/favicon/rnz-favicon.svg` |

Replace `@latest` with:
- `@1.0.0` - exact version
- `@1` - latest 1.x.x
- `@latest` - always latest

## Structure

```
├── README.md
├── package.json
├── .gitignore
│
├── brand/
│   ├── logo/
│   │   ├── rnz.svg           # Master logo (black)
│   │   ├── rnz-black.svg     # Black variant
│   │   ├── rnz-white.svg     # White variant
│   │   └── rnz-current.svg   # currentColor for styling
│   │
│   ├── subbrands/
│   │   ├── rnz-ai.svg
│   │   ├── rnz-commerce.svg
│   │   ├── rnz-infra.svg
│   │   ├── rnz-labs.svg
│   │   └── rnz-web.svg
│   │
│   ├── badge/
│   │   └── powered-by-rnz.svg
│   │
│   └── favicon/
│       └── rnz-favicon.svg
│
├── react/
│   ├── package.json
│   ├── tsconfig.json
│   ├── index.ts
│   ├── components/
│   │   ├── index.ts
│   │   ├── RNZLogo.tsx
│   │   ├── RNZBadge.tsx
│   │   └── RNZSubbrand.tsx
│   └── hooks/
│
└── examples/
    ├── html.html
    ├── tailwind.jsx
    ├── nextjs.tsx
    └── wordpress.php
```

## Usage

### CDN (jsDelivr) - RECOMANDAT

Cea mai simplă metodă - fără instalări, direct din GitHub:

```html
<!-- Logo variants -->
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/logo/rnz-black.svg" alt="RNZ Logo" width="150">
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/logo/rnz-white.svg" alt="RNZ Logo White" width="150">
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/logo/rnz-current.svg" alt="RNZ Logo" width="150">

<!-- Subbrands -->
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-labs.svg" alt="RNZ Labs" width="120">
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-ai.svg" alt="RNZ AI" width="100">
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/subbrands/rnz-web.svg" alt="RNZ Web" width="100">

<!-- Badge -->
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/badge/powered-by-rnz.svg" alt="Powered by RNZ" width="200">

<!-- Favicon -->
<link rel="icon" href="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@latest/brand/favicon/rnz-favicon.svg">
```

**Pentru versionare explicită:**
```html
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@1.0.0/brand/logo/rnz-black.svg">
```

**Pentru ultima versiune minor/patch:**
```html
<img src="https://cdn.jsdelivr.net/gh/rnzor/rnz-brand@1/brand/logo/rnz-black.svg">
```

### HTML (Local)

```html
<!-- Logo variants -->
<img src="rnz-brand/brand/logo/rnz-black.svg" alt="RNZ Logo" width="150">
<img src="rnz-brand/brand/logo/rnz-white.svg" alt="RNZ Logo White" width="150">
```

### React / Next.js

```bash
npm install @rnz/react
```

```tsx
import { RNZLogo, RNZBadge, RNZSubbrand } from '@rnz/react';

// Logo variants
<RNZLogo variant="black" />
<RNZLogo variant="white" />
<RNZLogo variant="current" />  // For theming

// With custom size
<RNZLogo variant="black" width={200} height={60} />

// Subbrands
<RNZSubbrand name="labs" />
<RNZSubbrand name="ai" />
<RNZSubbrand name="web" />
<RNZSubbrand name="commerce" />
<RNZSubbrand name="infra" />

// Badge
<RNZBadge />
```

### Tailwind CSS

```tsx
import { RNZLogo, RNZSubbrand } from '@rnz/react';

function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4">
      <RNZLogo variant="black" className="h-8" />
      <div className="flex gap-4">
        <RNZSubbrand name="labs" variant="black" className="h-5" />
        <RNZSubbrand name="ai" variant="black" className="h-5" />
      </div>
    </nav>
  );
}

// Dark mode
<div className="dark:bg-gray-900 dark:p-4">
  <RNZLogo variant="white" className="h-8" />
</div>
```

### WordPress

**Shortcodes:**

```php
// Logo
[rnz_logo variant="black" width="150"]
[rnz_logo variant="white"]
[rnz_logo variant="current" width="150"]

// Subbrands
[rnz_subbrand name="labs"]
[rnz_subbrand name="ai"]
[rnz_subbrand name="web"]
[rnz_subbrand name="commerce"]
[rnz_subbrand name="infra"]

// Badge
[rnz_badge width="200"]
```

**PHP Functions:**

```php
<?php
// Get logo SVG
echo get_rnz_logo( 'black' );
echo get_rnz_logo( 'white' );

// Get subbrand SVG
echo get_rnz_subbrand( 'labs', 'black' );

// Get badge SVG
echo get_rnz_badge();
?>
```

## Versioning

This package follows [Semantic Versioning](https://semver.org/).

- **Major**: Breaking changes (logo redesign, removed assets)
- **Minor**: New assets (new subbrands, new variants)
- **Patch**: Bug fixes, optimizations

When updating assets:

1. Update the version in `package.json`
2. Update `CHANGELOG.md`
3. Create a new git tag
4. Publish to npm (for `@rnz/react`)

## Updating Assets

When updating logos or creating new variants:

1. Add or modify SVG files in `brand/logo/`, `brand/subbrands/`, or `brand/badge/`
2. Update React components if new props are needed
3. Update documentation
4. Test in all integration examples
5. Commit and tag

### SVG Requirements

- Use `currentColor` for color flexibility in React components
- Use `fill="#000000"` for black variant
- Use `fill="#FFFFFF"` for white variant
- Keep viewBox consistent across variants
- Optimize SVG (remove unnecessary metadata)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add or update assets
4. Update documentation
5. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) for details.
