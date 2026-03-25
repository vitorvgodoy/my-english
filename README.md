# Datacenters & Nature — English School Presentation

A dark, terminal-aesthetic single-page Next.js presentation site.

## Setup

1. Copy all files into your Next.js project root (created with `npx create-next-app@latest`)

2. Install jsPDF for the PDF download feature:
```bash
npm install jspdf
npm install --save-dev @types/jspdf
```

3. Make sure your `package.json` has these dependencies (they come with create-next-app):
- next
- react
- react-dom
- tailwindcss
- typescript

4. Run the dev server:
```bash
npm run dev
```

5. Open http://localhost:3000

## File Structure

```
app/
  page.tsx          ← Main page (imports all sections)
  layout.tsx        ← Root layout with fonts
  globals.css       ← Global styles + animations
components/
  Navbar.tsx        ← Fixed navigation bar
  Hero.tsx          ← Full-screen hero with matrix effect
  Introduction.tsx  ← Overview & stats
  WhoBuilds.tsx     ← Who builds datacenters
  WaterImpact.tsx   ← Water consumption data
  EnergyImpact.tsx  ← Energy usage data
  Carousel.tsx      ← Datacenter photo carousel
  DamageCarousel.tsx← Environmental damage carousel
  Trends.tsx        ← Future projections
  DownloadSection.tsx ← PDF & text download buttons
```

## Features
- Dark terminal aesthetic with green accent colors
- Animated hero with scanline + matrix effects
- Interactive photo carousels (datacenters + environmental damage)
- Real data visualizations with progress bars and charts
- PDF download generated client-side with jsPDF
- Plain text download
- Responsive layout
- Smooth scroll navigation
