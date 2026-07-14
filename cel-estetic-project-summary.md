# Cel.estetic Project Summary

## Overview

Celestetic Vietnam is a static-first Next.js App Router website operated by GAIA Cosmeceuticals, the exclusive Celestetic distributor in Vietnam.

- Domain: `https://www.celestetic.vn`
- Stack: Next.js 16.2.4, React 19.2.4, TypeScript, Tailwind CSS 4
- Main color: `#72383D`
- Content model: local JSON/TypeScript data, no backend or CMS
- Validation: Node tests, ESLint, TypeScript production build, GitHub Actions CI

## Routes

| Route | Purpose |
|---|---|
| `/` | Responsive homepage |
| `/gioi-thieu` | GAIA and Celestetic introduction |
| `/san-pham` | Searchable and filterable product catalog |
| `/san-pham/[slug]` | Static product detail pages |
| `/lieu-trinh` | Treatment overview |
| `/blog` | Skincare knowledge index |
| `/blog/[slug]` | Static blog articles |
| `/gaia-cosmetics-vietnam` | Distributor and agency cooperation |
| `/lien-he` | Official contact information |
| `/ho-tro/[slug]` | FAQ and customer policies |
| `/robots.txt` | Generated crawler rules |
| `/sitemap.xml` | Static, product, blog, support and image sitemap entries |

## Data Sources

- `app/data/danh-sach.json`: six Celestetic products.
- `app/data/blog-posts.ts`: seven skincare and treatment articles.
- `app/data/site.ts`: canonical company details, navigation and footer links.
- `app/data/support-pages.ts`: FAQ, shipping, privacy, returns and payment content.
- `info-data.txt`: owner-provided source copy used to enrich matching products.

Product categories are explicit: `Perfect`, `Peel`, and `Ampoule`. Product filters use this field instead of inferring categories from product names.

## Shared UI

- `Header`, `HamburgerButton`, and `HamburgerDrawer`: accessible site navigation.
- `CoverImage`: optimized local/Uploadcare images through `next/image`.
- `SiteFooter`: shared legal/contact details, Bộ Công Thương badge and support navigation.
- `HeaderWithMenu`: self-contained menu header for server-rendered support pages.

The hamburger supports Escape-to-close, restores focus, locks background scrolling, exposes dialog/expanded ARIA state, and submits product searches to `/san-pham?q=...`.

## Product Experience

The product catalog supports text search and category filters at mobile and desktop sizes. Product detail pages provide description, results, ingredients, benefits, usage instructions and related products.

The site is a consultation catalog, not a checkout system. Calls to action use the official phone/contact route; no fake cart, pricing, stock or payment UI is shown.

Unknown product and support slugs are rejected with static 404 behavior through `dynamicParams = false`.

## SEO

- Root and route-level metadata with canonical URLs.
- Open Graph and Twitter metadata.
- Organization and Product JSON-LD.
- Product/blog static params.
- Sitemap entries for every public route plus product/blog images.
- Sitemap last updated: 2026-07-14.

## Company Data

Canonical company data is stored only in `app/data/site.ts`:

- CÔNG TY TNHH TM & DV GAIA VIỆT NAM
- Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội
- 0932471988
- info@gaiacosmetics.vn

Unknown tax information and unverified social/payment links are intentionally not displayed.

## Commands

```bash
npm run dev
npm test
npm run lint
npm run build
```

CI runs install, tests, lint and production build for pushes to `main` and pull requests.
