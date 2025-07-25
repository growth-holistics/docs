# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the Holistics documentation repository built with Docusaurus 2. It contains documentation for Holistics, a self-service BI platform.

**Tech Stack:**
- Docusaurus 2.4.1 (React-based static site generator)
- MDX for documentation content
- Node.js 16.14.2+
- Yarn package manager
- Flox for development environment management
- Docker + Nginx for production deployment
- Github Actions for CI/CD

## Writing Styles

- Be conversational, make it sounds like humans instead of AI.
- Supplement with examples when suitable/necessary.

## Essential Commands

### Development

**Using Flox (Recommended):**
```bash
flox activate       # Activate flox environment with correct Node.js version
cd docusaurus
yarn install        # Install dependencies
yarn start         # Start dev server on port 3000 with hot reload
yarn build         # Build production-ready static files
yarn serve         # Serve built files locally for testing
```

**Manual Setup:**
```bash
cd docusaurus
yarn install        # Install dependencies (requires Node.js 16.14.2+)
yarn start         # Start dev server on port 3000 with hot reload
yarn build         # Build production-ready static files
yarn serve         # Serve built files locally for testing
```

### Maintenance Scripts
```bash
# Check for broken links
cd docusaurus
./script/check_links.sh

# Optimize images (adds width/height attributes)
node utils/set_size_for_images.js

# Optimize videos (adds width/height attributes)
node utils/set_size_for_videos.js

# Trigger Algolia search reindex
node docusaurus/script/algolia_crawler.js
```

### Testing
```bash
# Always run before committing to check for broken links
cd docusaurus
yarn build

# Test redirects
yarn build && yarn serve
```

## Architecture

### Directory Structure
```
/docusaurus/              # Main source directory
  ├── docs/              # Main documentation content
  ├── release-notes/     # Release notes by year
  ├── src/               # React components and custom CSS
  ├── plugins/           # Custom Docusaurus plugins
  ├── static/            # Static assets (images, etc.)
  └── sidebars.js        # Documentation structure
```

### Key Configuration Files
- `docusaurus.config.js` - Site configuration, plugins, navbar, footer
- `sidebars.js` - Documentation sidebar structure
- `redirects.yml` - URL redirects (auto-generates nginx rules)

### Custom Plugins
1. **Video Player** (`plugins/docusaurus-video-player/`) - Provides `<VideoPlayer>` component
2. **Image Zoom** (`plugins/docusaurus-image-zoom/`) - Click-to-zoom on images
3. **Changelog** (`plugins/changelog/`) - Custom release notes functionality
4. **Scroll to Active** - Auto-scrolls sidebar to active item

### Custom MDX Components
- `<VideoPlayer src="/path/to/video.mp4" />` - Expandable video player
- `<Tabs>` / `<TabItem>` - Tabbed content
- `DocImage` - Custom image wrapper (auto-applied)
- `CustomChartGallery` - Chart examples gallery

## Development Patterns

### Adding New Documentation
1. Create `.md` or `.mdx` file in appropriate directory under `/docusaurus/docs/`
2. Add frontmatter:
```yaml
---
title: "Page Title"
sidebar_label: "Sidebar Label"
slug: /custom-url-path  # optional
---
```
3. Add to `sidebars.js` if needed

### Using Custom Components
```jsx
// Video with expand functionality
<VideoPlayer src="/videos/demo.mp4" width="100%" />

// Tabbed content
<Tabs>
  <TabItem value="sql" label="SQL">
    ```sql
    SELECT * FROM users
    ```
  </TabItem>
  <TabItem value="aml" label="AML">
    ```aml
    Model users {
      type: 'table'
    }
    ```
  </TabItem>
</Tabs>
```

### Working with Redirects
1. Edit `/docusaurus/redirects.yml`
2. Format:
  ```
    redirects:
      - src: /old-path
        dst: /new-path
  ```
3. Test with `yarn build && yarn serve`
4. Nginx rules auto-generated during Docker build

### Code Syntax Highlighting
Supports multiple languages including custom `aml` syntax:
- `sql`, `javascript`, `typescript`, `python`
- `aml` - Custom Analytics Modeling Language
- Line highlighting with `// highlight-line` comments

## CI/CD Pipeline

CircleCI runs 4 jobs on every commit:
1. **check_http_string** - Ensures HTTPS usage (no http URLs)
2. **build** - Verifies documentation builds successfully
3. **lint** - Validates redirects.yml syntax
4. **deploy** - Deploys to production (master branch only)

## Important Notes

- **No test framework** - Rely on build verification
- **No ESLint/Prettier** - Follow existing code style
- **Swizzled components** may break on Docusaurus upgrades
- **Search uses Algolia** - Manual reindex sometimes needed
- **Images from CDN** should use HTTPS
- **Math equations** supported via KaTeX

## Common Issues

1. **Port 3000 in use** - Kill existing process before `yarn start`
2. **Broken links** - Run link checker before committing
3. **Search not updating** - Trigger Algolia reindex
4. **Redirect not working** - Check YAML syntax and rebuild