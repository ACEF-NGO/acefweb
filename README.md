# ACEF Website

The official website for ACEF (Africa Climate and Environment Foundation), a youth-led Pan-African NGO dedicated to climate action, environmental protection, and sustainable development.

**Vision:** To become the global leader in climate, environmental, and community service.  
**Tagline:** "Empowering Grassroots for a Sustainable Future"

Built with **Next.js 15**, **React 19**, and **Tailwind CSS 4**.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Icons**: [Google Material Symbols](https://fonts.google.com/icons)
- **Animation**: [Framer Motion](https://www.framer.com/motion/) (Recommended)

## Key Features

- **Programmes & Pillars**: Detailed breakdown of ACEF's 10 areas of focus.
- **Project Portfolio**: Showcase of ongoing and completed projects with impact stats.
- **Impact Dashboard**: Visualizers for metrics like Trees Planted, Countries Reached, etc.
- **News & Insights**: Blog and article hub for updates and educational content.
- **Get Involved**: Opportunities for volunteering, partnerships, and careers.
- **Donation Portal**: Country-specific donation routing.
- **Interactive Gallery**: Media showcase of ACEF's work.

## Project Structure

- `src/app/(public)`: Public-facing pages (Home, About, Programmes, Impact, etc.).
- `src/components/sections`: Page-specific components organized by feature (e.g., `home`, `about`, `projects`).
- `src/components/layout`: Global layout components (Header, Footer).
- `src/components/ui`: Reusable UI primitives (Buttons, Cards, Inputs).
- `public`: Static assets.

## Getting Started

### Prerequisites

- Node.js 20.x or later
- npm (latest version)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build and Deployment

To create a production build:

```bash
npm run build
```

## Contributing

- **Styling**: Use Tailwind CSS utility classes. Avoid custom CSS module files unless absolutely necessary.
- **Responsiveness**: Ensure all components are mobile-first.
- **Images**: Use `next/image` for all images to ensure optimization.
