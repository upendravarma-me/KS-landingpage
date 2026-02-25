# Kernel Sphere Landing Page

Marketing and product landing page for **Kernel Sphere**, a DOM-native browser automation platform for developer workflows.

This project is built with Next.js App Router and includes a single-page home experience with:
- Hero section with Docs/GitHub CTAs
- Model/provider badges
- "How It Works" flow cards
- Use-case highlights
- Community and company footer links
- Custom 404 page

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- ESLint 9

## Project Structure

```text
src/
  app/
    globals.css
    layout.tsx
    not-found.tsx
    page.tsx
  components/
    Footer.tsx
    HomePageContent.tsx
    Navbar.tsx
public/
  logo/
```

## Getting Started

### Prerequisites

- Node.js 20+ (recommended)
- npm

### Install

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start local development server
- `npm run build` - Create production build
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Routes

- `/` - Main landing page
- `*` - Custom not found page (`src/app/not-found.tsx`)

Note: The UI includes links to `/docs`, `/examples`, `/changelog`, `/privacy`, and `/terms`. Add matching route files under `src/app/` to make those pages live.

## Assets and Styling

- Global styles: `src/app/globals.css`
- Page and component styling: Tailwind utility classes in component files
- Brand assets: `public/logo/*`

## Deployment

Deploy as a standard Next.js app (for example on Vercel).

```bash
npm run build
npm run start
```
