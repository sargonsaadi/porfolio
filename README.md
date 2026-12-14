# Sargon Saadi Portfolio

A fast, static cinematography portfolio website built with [Astro](https://astro.build).

## Features

- **Fast**: Static site with optimized images (WebP), lazy-loading videos
- **Responsive**: Looks great on desktop and mobile
- **SEO-ready**: Open Graph tags, meta descriptions, semantic HTML
- **Free hosting**: Deploy to Vercel with no backend or paid services

## Pages

- **Home** (`/`) - Hero section with featured work
- **Films** (`/films`) - Video portfolio with lazy-loading YouTube/Vimeo embeds
- **Mystery of the Flower** (`/mystery`) - Dedicated page for the short film
- **About** (`/about`) - Biography and selected work
- **Contact** (`/contact`) - Email link (mailto:sargonsaadi@gmail.com)

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

### Option 1: Import from Git

1. Push this repo to GitHub/GitLab
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel auto-detects Astro - just click Deploy

### Option 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Custom Domain

After deploying:
1. Go to your Vercel project settings → Domains
2. Add `sargonsaadi.com` and `www.sargonsaadi.com`
3. Update your domain's DNS to point to Vercel (they'll provide the records)

## Adding a New Project/Video

### Add a video to the Films page

1. Open `src/pages/films.astro`
2. Add a new object to the `films` array:

```javascript
{
  title: 'Your Film Title',
  type: 'youtube', // or 'vimeo'
  id: 'VIDEO_ID',  // e.g., 'dQw4w9WgXcQ' for YouTube
  duration: '10:30', // optional
  description: 'Film description here.',
  credits: 'Director: Name • Cinematographer: Name' // optional
}
```

### Add a new image

1. Add the image to `public/images/`
2. For best performance, convert to WebP and resize appropriately:
   ```bash
   convert input.jpg -resize 1200x\> -quality 85 public/images/output.webp
   ```

### Create a new page

1. Add a new `.astro` file in `src/pages/`
2. Import and use the BaseLayout:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="Page Title | Sargon Saadi">
  <section>
    <h1>Your Content</h1>
  </section>
</BaseLayout>
```

## Project Structure

```
├── public/
│   ├── images/          # Optimized images (WebP)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── VideoEmbed.astro  # Lazy-loading video component
│   ├── layouts/
│   │   └── BaseLayout.astro  # Shared layout with header/footer
│   └── pages/
│       ├── index.astro       # Home
│       ├── films.astro       # Films/Videos
│       ├── mystery.astro     # Mystery of the Flower
│       ├── about.astro       # About
│       └── contact.astro     # Contact
├── astro.config.mjs
├── vercel.json              # Redirects & headers
└── package.json
```

## Video Embeds

Videos use a click-to-play facade for performance:
- Shows video thumbnail initially (no iframe loaded)
- Clicking plays the video by loading the embed
- YouTube thumbnails auto-fetched; Vimeo uses local fallbacks

## Contact

The contact page uses a simple mailto link to `sargonsaadi@gmail.com` (extracted from the original Wix site). No backend or form service required.

## Redirects

Old Wix URLs are redirected in `vercel.json`:
- `/photography` → `/` (photography section removed per request)
- `/cart-page` → `/`
