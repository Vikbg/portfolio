# Viktor's Portfolio

Personal portfolio website showcasing full-stack development projects built with modern web technologies.

Live site: [https://vikbg.github.io/portfolio/](https://vikbg.github.io/portfolio/)

## Project Overview

This is a Next.js 16 portfolio that highlights projects across multiple tech stacks including Node.js, Rust, C++, Swift, and web development. The site features smooth animations, responsive design, and project showcases with terminal-like output displays.

## Tech Stack

- **Framework**: Next.js 16.5.3 with Turbopack
- **Language**: TypeScript 6.0.3
- **Styling**: Tailwind CSS 4.3.5
- **Animations**: GSAP 3.15.1
- **Icons**: React Icons 5.7.0
- **Runtime**: Node.js 24 LTS
- **Package Manager**: pnpm 10.34.11

## Project Structure

```
src/
├── app/
│   ├── components/          # Reusable React components
│   │   ├── About.tsx       # About section with animations
│   │   ├── Contact.tsx     # Contact and social links
│   │   ├── Footer.tsx      # Page footer
│   │   ├── FakeTerminal.tsx # Terminal output display
│   │   ├── Hero.tsx        # Landing hero section
│   │   ├── Navbar.tsx      # Navigation bar
│   │   ├── ProjectCard.tsx # Individual project display
│   │   ├── Projects.tsx    # Projects section
│   │   ├── ScrollToButton.tsx # Scroll animation component
│   │   ├── ServiceCard.tsx # Service offerings display
│   │   ├── Services.tsx    # Services section
│   │   ├── Skills.tsx      # Skills section
│   │   └── Viktor.tsx      # Profile component
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── not-found.tsx       # 404 page
│   ├── sitemap.ts          # Static sitemap
│   └── globals.css         # Global styles
├── data/
│   └── projects.ts         # Projects data
└── lib/
    └── paths.ts            # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 24 or higher
- pnpm 10 or higher

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

The app will be available at `http://localhost:3000`.

## Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Create optimized production build
- `pnpm build:pages` - Build for GitHub Pages deployment
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm typecheck` - Run the TypeScript compiler without emitting files
- `pnpm test` - Run Vitest in watch mode
- `pnpm test:run` - Run the Vitest suite once

## Deployment

### GitHub Pages

The site is configured for GitHub Pages deployment with automatic CI/CD:

```bash
# Build for GitHub Pages
pnpm build:pages
```

This sets the base path to `/portfolio` and disables Next.js image optimization.

## Features

- Responsive design optimized for mobile and desktop
- Smooth scroll animations with GSAP
- Terminal-style project output displays
- Project data managed in TypeScript for easy updates
- SEO optimized with metadata, Open Graph tags, Person JSON-LD, and a sitemap
- Accessible components with ARIA labels, a skip link, and visible focus styles
- 404 error page
- TypeScript strict mode enabled
- Turbopack for fast builds

## Customization

### Adding Projects

Edit `src/data/projects.ts` and add new project objects following this structure:

```ts
{
  title: "Project Name",
  status: "In Progress",
  tags: ["Tech1", "Tech2"],
  description: "Project description",
  terminalOutput: [
    {
      segments: [
        { text: "viktor_srhk@pop-os", tone: "prompt" },
        { text: ":~/project$" },
        { text: " pnpm dev", tone: "command" },
      ],
    },
  ],
  label: "Link label",
  href: "https://github.com/...",
}
```

Terminal output is stored as text segments, not HTML strings.

### Styling

The site uses Tailwind CSS. Customize the design by modifying classes in components or adjusting Tailwind config.

## Performance

- Uses Next.js App Router for optimal bundle size
- Turbopack for 5x faster builds
- Image optimization disabled for static export
- GSAP for performant animations
- Minimal dependencies

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Personal portfolio - feel free to use as inspiration but please do not republish as your own.

## Contact

Find me on:

- GitHub: [Vikbg](https://github.com/Vikbg)
- Email: viktorsrhk@gmail.com
- Location: France
- Live site: [https://vikbg.github.io/portfolio/](https://vikbg.github.io/portfolio/)
