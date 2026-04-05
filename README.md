# مدونة الظل — Arabic Lifestyle & Streaming Blog

An Arabic RTL blog built with [Astro](https://astro.build), styled with [Tailwind CSS](https://tailwindcss.com), and designed for affiliate monetization from day one.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server (localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Publishing a New Post

1. Create a `.md` or `.mdx` file in `src/content/blog/`:

```yaml
---
title: "عنوان المقال"
description: "وصف قصير للمقال"
date: 2026-03-28
category: streamers  # streamers | sports | self-improvement | tech-life
tags:
  - tag1
  - tag2
affiliateProducts:
  - name: "اسم المنتج"
    store: amazon-sa  # amazon-sa | amazon-ae | noon | iherb | jarir | other
    url: "https://..."
    price: "٩٩ ر.س"
---

Your content here in Arabic...
```

2. For MDX posts with inline affiliate buttons, import the component:

```mdx
import AffiliateLink from '../../components/AffiliateLink.astro';

Some content...

<AffiliateLink
  href="https://amazon.sa/dp/XXXXX?tag=yourtag-20"
  store="amazon-sa"
  productName="اسم المنتج"
/>
```

3. Commit and push — Cloudflare Pages auto-deploys.

## Deploying to Cloudflare Pages

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com) and create a new project
3. Connect your GitHub repo
4. Set build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node.js version:** `22` (set in Environment Variables as `NODE_VERSION=22`)
5. Deploy — your site will be live at `your-project.pages.dev`
6. (Optional) Add a custom domain in Cloudflare Pages settings

## Setting Up Analytics

1. In your Cloudflare dashboard, go to **Web Analytics**
2. Add your site and copy the token
3. Replace `YOUR_TOKEN` in `src/layouts/BaseLayout.astro` with your actual token

## Setting Up Affiliate Links

Replace placeholder affiliate tags throughout the site:

- **Amazon.sa:** Replace `?tag=yourtag-20` with your actual Amazon Associates tag
- **Noon:** Replace `PLACEHOLDER` URLs with real Noon affiliate links (sign up via [ArabyAds](https://arabyads.com))
- **iHerb:** Sign up at [iHerb Affiliate](https://www.iherb.com/affiliate)

## Project Structure

```
src/
  content/
    blog/          → Markdown/MDX blog posts
    content.config.ts → Collection schema
  components/
    AffiliateLink.astro  → Styled affiliate link button
    BlogCard.astro       → Post preview card
    CategoryBadge.astro  → Category label badge
    Footer.astro         → Footer with affiliate disclosure
    Header.astro         → Navigation header
    SEOHead.astro        → Meta tags, OG, structured data
  layouts/
    BaseLayout.astro     → RTL Arabic base layout
    BlogPost.astro       → Single post layout
  pages/
    index.astro          → Homepage
    about.astro          → About page
    blog/[...slug].astro → Blog post pages
    category/[category].astro → Category pages
  styles/
    global.css           → Tailwind + theme tokens
```

## Customization

- **Pseudonym/Brand:** Search for `مدونة الظل` across the project and replace with your chosen name
- **Colors:** Edit theme tokens in `src/styles/global.css`
- **Categories:** Edit the `category` enum in `src/content.config.ts` and update `Header.astro` + `CategoryBadge.astro`
- **Social links:** Update `src/pages/about.astro`

## Tech Stack

- [Astro](https://astro.build) v6 — Static site generator
- [Tailwind CSS](https://tailwindcss.com) v4 — Utility-first CSS
- [MDX](https://mdxjs.com) — Markdown with components
- IBM Plex Sans Arabic — Web font
- Cloudflare Pages — Hosting (free)
- Cloudflare Web Analytics — Analytics (free)
