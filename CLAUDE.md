# Holistics Documentation Project

## Project Overview
This is the documentation site for Holistics, a self-service BI platform. The documentation is built using Docusaurus v3.

## Tech Stack
- **Framework**: Docusaurus v3
- **Language**: TypeScript
- **Styling**: CSS with custom styles
- **Search**: Algolia DocSearch
- **API Docs**: Redocusaurus

## Project Structure
```
/Users/huy/coding/docs/
├── docusaurus/              # Main documentation site
│   ├── docs/               # Documentation content
│   ├── src/                # Source code
│   │   ├── css/           # Custom styles
│   │   ├── prism/         # Syntax highlighting themes
│   │   └── theme/         # Theme customizations
│   ├── static/            # Static assets
│   ├── plugins/           # Custom Docusaurus plugins
│   ├── docusaurus.config.ts  # Main configuration
│   └── sidebars.ts        # Sidebar configuration
├── nginx/                  # Nginx configuration
└── Dockerfile             # Docker configuration
```

## Recent Changes
- Merged master branch into upgrade_to_v3 branch
- Resolved conflicts in configuration files (docusaurus.config.ts, sidebars.ts)
- Updated file naming convention from hyphens to underscores (e.g., period-to-date.md → period_to_date.md)
- Moved prism theme files from src/utils to src/prism directory
- Added new CSS files: sidebar.css and docimage.css
- Configuration uses TypeScript with ES module syntax

## Build Commands
The project uses npm/yarn for package management. Common commands would likely include:
- `npm install` or `yarn install` - Install dependencies
- `npm start` or `yarn start` - Start development server
- `npm run build` or `yarn build` - Build for production

## Git Information
- Current branch: upgrade_to_v3
- Main branch: master
- Repository contains documentation for Holistics 4.0

## Important Files
- **docusaurus.config.ts**: Main Docusaurus configuration with site metadata, plugins, themes
- **sidebars.ts**: Defines the documentation sidebar structure
- **src/prism/**: Contains prismLight.js and prismDark.js for syntax highlighting themes

## Notes
- The project is migrating from Docusaurus v2 to v3
- Uses TypeScript for configuration files
- Includes custom plugins for changelog, GTM, image zoom, and scroll behavior
- Documentation includes guides for AMQL (Analytics Markup Query Language)
- Supports both light and dark themes