# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a modern, minimalist portfolio template built with Astro and Tailwind CSS v4. It's designed to be easily customizable through a single configuration file while maintaining a clean, professional appearance.

## Tech Stack

- **Astro**: Static site generator
- **Tailwind CSS v4**: Utility-first CSS framework using the new @tailwindcss/vite plugin
- **TypeScript**: For type-safe configuration
- **Tabler Icons**: Icon library

## Development Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
```

## Architecture

The project follows a component-based architecture with all customization centralized in `src/config.ts`:

- **Components** (`src/components/`): Sidebar (fixed profile card with photo, links and section nav; stacks on top on mobile), Section (shared heading wrapper), About, News, Projects, Experience, Education, Footer
- **Main Layout** (`src/pages/index.astro`): Single-page layout that imports all components
- **Configuration** (`src/config.ts`): Single source of truth for all content and customization

### Key Architectural Decisions

1. **Single Configuration File**: All content is managed through `src/config.ts` to make customization simple
2. **Conditional Rendering**: Sections automatically hide if their data is removed from the config
3. **Component Independence**: Each section is a self-contained component that reads from the config
4. **Accent Color System**: Single `accentColor` in config is the sidebar background and the link/badge color

## Important Implementation Details

- The site uses Tailwind CSS v4 with the Vite plugin configuration
- No linting or testing framework is currently configured
- All components are in `.astro` format (not React/Vue/etc)
- Fonts: Inter (body) and Source Serif 4 (name and headings) from Google Fonts, exposed as Tailwind `font-sans` / `font-serif` in `src/styles/global.css`
- Social links in the config are all optional and will conditionally render

## Working with Components

When modifying components:
1. Components read directly from the imported `siteConfig` object
2. Use Tailwind utility classes for styling
3. Keep the formal academic-profile look (white page, serif headings, no decorative effects)
4. Use Tabler Icons for consistency with existing icons

## Configuration Structure

The `src/config.ts` exports a `siteConfig` object with these sections:
- Basic info: name, title, affiliation, location, description, accentColor, photo (file name in `public/`, empty shows initials)
- Social links: email, linkedin, resume (file in `public/`, e.g. `resume.pdf`, or a full URL), github (all optional)
- Link-preview (Open Graph / Twitter) tags in `index.astro` use `description` and `photo`
- news: array of {date, text}
- aboutMe: string
- skills: string[]
- projects: array of {name, description, links: {label, url}[], skills}
- experience: array of {company, title, dateRange, bullets}
- education: array of {school, degree, dateRange, achievements}