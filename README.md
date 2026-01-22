# Docusaurus Hub Brand Package

Brand package for Docusaurus documentation hubs. Customize colors, fonts, and navbar style for consistent branding across multiple Docusaurus projects.

## Installation

```bash
# From npm (if published)
npm install @michaelstingl/docusaurus-hub-brand

# Or as a git dependency in package.json:
"@michaelstingl/docusaurus-hub-brand": "github:michaelstingl/docusaurus-hub-brand-package"
```

## Usage in Docusaurus Projects

```ts
// docusaurus.config.ts
import {
  cssPath,
  colorModeInitPath,
  brandThemeConfig,
} from '@michaelstingl/docusaurus-hub-brand';

export default {
  // ...

  // Use the brand's color mode initialization
  clientModules: [colorModeInitPath],

  presets: [
    [
      'classic',
      {
        theme: {
          // Include the brand CSS
          customCss: [cssPath, './src/css/custom.css'],
        },
      },
    ],
  ],

  themeConfig: {
    // Spread the brand's theme config
    ...brandThemeConfig,

    // Your customizations
    navbar: {
      ...brandThemeConfig.navbar,
      logo: {
        alt: 'My Site',
        src: 'img/logo.svg',
      },
      // ... items
    },
  },
};
```

## Customization

### Brand Configuration

Edit `src/brand.config.ts`:

```ts
export const brand: BrandConfig = {
  colors: {
    primary: '#2e8555',   // Main brand color
    accent: '#25c2a0',    // Hover/highlight color
    neutral: '#25c2a0',   // Dark mode primary
  },
  fonts: {
    heading: { family: 'Inter', weight: 600 },
    body: { family: 'Inter', weights: [400, 700] },
  },
  navbar: 'dark',     // 'dark' | 'light' | 'auto'
  darkMode: 'neutral', // 'neutral' | 'branded'
};
```

### Colors

| Property | Usage |
|----------|-------|
| `primary` | Navbar background (dark mode), links, primary buttons |
| `accent` | Hover states, highlights, CTAs |
| `neutral` | Becomes primary color in dark mode |

Color variants (dark, darker, light, lighter, etc.) are automatically generated.

### Fonts

Fonts are loaded from Google Fonts. Specify:
- `family`: Font family name (e.g., "Inter", "Roboto", "Open Sans")
- `weight` / `weights`: Font weights to load

### Navbar Style

| Value | Description |
|-------|-------------|
| `'dark'` | White text on dark background (uses primary color) |
| `'light'` | Dark text on light background |
| `'auto'` | Follows the current theme |

### Dark Mode Style

| Value | Description |
|-------|-------------|
| `'neutral'` | Traditional dark gray background (default, easier on eyes) |
| `'branded'` | Brand primary color as background (intense, fully branded) |

### Assets

Replace the files in `src/assets/`:
- `logo.svg` - Light theme logo
- `logo-dark.svg` - Dark theme logo (optional)
- Add `favicon.ico` if needed

## Package Exports

```ts
import {
  // Brand configuration
  brand,

  // Paths for Docusaurus config
  cssPath,
  colorModeInitPath,
  assets,

  // Theme config fragment
  brandThemeConfig,
  themeConfig, // alias for brandThemeConfig

  // Utilities (for custom CSS generation)
  generateBrandCss,
  generateColorVariants,
} from '@michaelstingl/docusaurus-hub-brand';
```

## Development

```bash
# Install dependencies
bun install

# Build the package
bun run build

# The build creates:
# - dist/index.js, dist/index.d.ts (main exports)
# - dist/css/brand.css (generated CSS)
# - dist/theme/ (client modules)
# - dist/assets/ (logos, favicon)
```

## Publishing

### To npm

```bash
npm publish --access public
```

### As Git Dependency

No publishing needed. Reference directly in `package.json`:

```json
{
  "dependencies": {
    "@michaelstingl/docusaurus-hub-brand": "github:michaelstingl/docusaurus-hub-brand-package"
  }
}
```

## License

MIT
