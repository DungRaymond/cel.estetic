# Celestetic Vietnam

Mobile-first website for Celestetic Vietnam by GAIA Cosmeceuticals.

GAIA Cosmeceuticals is the exclusive distributor of Celestetic in Vietnam. The site includes a responsive homepage, product catalog, product detail pages, treatment guides, skincare articles, distributor information, contact details, and customer-support policies.

## Development

```bash
npm run dev
```

## Validation

```bash
npm test
npm run lint
npm run build
```

## Project Notes

- Brand identity: GAIA Cosmeceuticals and Celestetic
- Market: Vietnam
- Primary domain: `https://www.celestetic.vn`
- Product data: Supabase `public.products`
- Product backup/seed source: `app/data/danh-sach.json` via `npm run seed:products`
- Blog data: `app/data/blog-posts.ts`
- Company/navigation data: `app/data/site.ts`
- Support content: `app/data/support-pages.ts`
- CI: `.github/workflows/ci.yml`
