# PERI PERI LONDON

Coming Soon website for **PERI PERI LONDON**.

**Live domain:** [https://periperilondon.com](https://periperilondon.com)

## Overview

A lightweight, responsive landing page for the restaurant brand. The site presents the brand name, launch message, and food photography without collecting personal data or using paid third-party services.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist`.

## Deployment

Hosted on **Cloudflare Pages** (free tier).

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Production branch | `main` |
| Build command | `npm run build` |
| Output directory | `dist` |

Pushes to `main` deploy automatically once the GitHub repository is connected to the Pages project.

## Custom domain

- Primary: `periperilondon.com`
- Alias: `www.periperilondon.com` redirects to the primary domain

The apex domain is served through Cloudflare DNS. HTTPS is provided by Cloudflare.

## Content notes

This Coming Soon page does not publish addresses, opening dates, telephone numbers, social accounts, or reviews.
