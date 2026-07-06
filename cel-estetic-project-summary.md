# Cel.estetic Project Summary

## 1. Overview

| Key | Value |
|---|---|
| **Brand / distributor** | GAIA Cosmeceuticals |
| **Legal company** | CÔNG TY TNHH TM & DV GAIA VIỆT NAM |
| **Distributed brand** | Celestetic |
| **Market / copy** | Việt Nam, Vietnamese UI copy |
| **Primary domain** | `https://www.celestetic.vn` |
| **Primary color** | `#72383D` |
| **Soft brand color** | `#EFE9E1` |
| **Footer contact button** | `#c2996b` |

This is a Next.js App Router storefront/content site for Celestetic Vietnam, presented by GAIA Cosmeceuticals as the exclusive distributor in Vietnam. The app now supports both desktop and mobile homepage layouts, product listing/detail routes, blog article routes, SEO metadata, sitemap, robots, and structured data.

## 2. Stack & Conventions

- **Next.js:** `16.2.4`
- **React:** `19.2.4`
- **TypeScript:** enabled through `tsconfig.json`
- **Styling:** mostly inline React styles, plus `app/globals.css` for Tailwind v4 import, resets, responsive display helpers, scrollbar hiding, and line clamp utilities.
- **Fonts:** `app/layout.tsx` loads Geist, Geist Mono, and Nunito through `next/font/google`.
- **Icons:** `lucide-react` is installed; some UI still uses text symbols or inline SVG-style shapes.
- **Important repo note:** `AGENTS.md` says this Next.js version has breaking changes, so relevant docs in `node_modules/next/dist/docs/` should be checked before code changes.

## 3. File Structure

```txt
app/
├── blog/[slug]/page.tsx              # Blog detail route
├── components/
│   ├── HamburgerButton.tsx
│   ├── HamburgerDrawer.tsx
│   └── Header.tsx
├── data/
│   ├── blog-posts.ts                 # Blog article data
│   └── danh-sach.json                # Product data source
├── gioi-thieu/
│   ├── layout.tsx                    # About page metadata
│   └── page.tsx                      # About/distributor story page
├── san-pham/
│   ├── [slug]/
│   │   ├── layout.tsx                # Product detail metadata/static params
│   │   └── page.tsx                  # Product detail page
│   ├── layout.tsx                    # Product listing metadata
│   └── page.tsx                      # Product listing/search page
├── globals.css
├── layout.tsx                        # Root metadata, fonts, Organization JSON-LD
├── page.tsx                          # Homepage desktop + mobile experiences
├── robots.ts                         # Generated robots.txt
└── sitemap.ts                        # Generated sitemap.xml
```

Other notable files:

- `public/favicon.svg`: active favicon referenced by metadata.
- `public/logo.svg`: present in `public`, but UI currently uses text `cel.estetic` instead of this logo.
- `package.json`: scripts are `dev`, `build`, `start`, `lint`.

## 4. SEO And Metadata

### Root Layout

`app/layout.tsx` defines:

- `metadataBase: https://www.celestetic.vn`
- Default title: `Celestetic Vietnam | GAIA Cosmeceuticals`
- Vietnamese description describing GAIA Cosmeceuticals as exclusive Celestetic distributor in Vietnam.
- Open Graph and Twitter metadata.
- Favicon via `/favicon.svg`.
- `robots` metadata with index/follow enabled.
- Organization JSON-LD:
  - `name`: `CÔNG TY TNHH TM & DV GAIA VIỆT NAM`
  - `alternateName`: `GAIA COSMECEUTICALS`
  - `email`: `info@gaiacosmetics.vn`
  - `telephone`: `0932471988`
  - address: `Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội`
  - brand: `Celestetic`

### Sitemap And Robots

`app/sitemap.ts` returns static, product, and blog routes:

- `/`
- `/gioi-thieu`
- `/san-pham`
- `/san-pham/[slug]` from `app/data/danh-sach.json`
- `/blog/[slug]` from `app/data/blog-posts.ts`

`app/robots.ts` allows all crawlers and points to:

```txt
https://www.celestetic.vn/sitemap.xml
```

## 5. Data Sources

### Products

`app/data/danh-sach.json` is the central product source for:

- Homepage best-selling product cards.
- `/san-pham` product listing and search.
- `/san-pham/[slug]` product details.
- Product sitemap entries.

Product shape used by pages:

```ts
type ProductData = {
  slug: string;
  "img-link": string;
  "product-name": string;
  usage: string[];
  ingredients: { name: string; detail: string }[];
  application: string[];
};
```

### Blogs

`app/data/blog-posts.ts` is the central blog source for:

- Homepage skincare knowledge carousel/preview.
- `/blog/[slug]` article pages.
- Sitemap blog entries.
- The three skincare treatment articles linked from homepage treatment cards.

Blog shape:

```ts
type BlogPost = {
  id: number;
  slug: string;
  tag: string;
  title: string;
  desc: string;
  gradient: string;
  image: string;
  readTime: string;
  intro: string;
  sections: { heading: string; body: string }[];
};
```

## 6. Homepage (`app/page.tsx`)

The homepage contains separate desktop and mobile render paths:

- `.desktop-home` is handled by `DesktopHome`.
- `.mobile-home` is handled in the main `HomePage` return.
- Responsive visibility is controlled in `app/globals.css`.

### Shared State

| State/ref | Use |
|---|---|
| `menuOpen` | Hamburger drawer visibility |
| `dotIndex` | Active hero slide |
| `blogIndex` | Active blog preview |
| `dragOffset`, `dragging`, `touchStartX`, `isDragging` | Mobile hero swipe handling |
| `timerRef` | Hero carousel autoplay |
| `blogTimerRef` | Blog preview autoplay |

### Homepage Data

- `heroBanners`: 3 Uploadcare hero images linking to product detail routes.
- `routines`: 3 treatment protocol cards:
  - Whitening Treatment
  - Flash C & Anti-Aging
  - Pure Treatment
- Treatment cards link to matching blog article URLs.
- `products`: first 8 records from `app/data/danh-sach.json`.
- `blogPosts`: imported from `app/data/blog-posts.ts`.
- `footerCompanyDetails` and `footerColumns`: shared footer data for desktop and mobile.

### Desktop Homepage

Desktop layout includes:

1. White sticky-style header with text logo `cel.estetic` and nav links.
2. Split hero: brand copy on the left, animated image carousel on the right.
3. Treatment section with large editorial cards and treatment images.
4. Best-selling products sourced from JSON.
5. Skincare knowledge section with featured article and article selector.
6. White 4-column footer.

### Mobile Homepage

Mobile layout includes:

1. Hamburger drawer.
2. Full-width hero carousel with swipe and dot controls.
3. Treatment section.
4. Best-selling products.
5. Review/testimonial section.
6. Skincare knowledge section.
7. White stacked footer using the same data as desktop.

### Footer

The homepage footer was updated to a white, squared, 4-column layout on desktop:

1. Company information column, about 35-40% width.
2. `Về chúng tôi`.
3. `Sản phẩm`.
4. `Hỗ trợ`.

Company footer details currently include:

- `CÔNG TY TNHH TM & DV GAIA VIỆT NAM`
- `Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội`
- `0932471988`
- `info@gaiacosmetics.vn`
- `Mã số thuế / Ngày cấp: Đang cập nhật`
- `Nơi cấp: Đang cập nhật`

The contact button uses `#c2996b`, white text, and zero border radius.

## 7. Shared Components

### `Header`

Used across pages for the `cel.estetic` text logo, hamburger trigger, and page-level navigation styling.

### `HamburgerDrawer`

Default links:

- `TRANG CHỦ` -> `/`
- `GIỚI THIỆU` -> `/gioi-thieu`
- `SẢN PHẨM` -> `/san-pham`
- `LIỆU TRÌNH` -> `/#lieu-trinh`
- `KIẾN THỨC CHĂM DA` -> `/#kien-thuc`
- `ĐẠI LÝ` -> `/#lien-he`
- `LIÊN HỆ` -> `/#lien-he`

The drawer includes social placeholders, a close button, nav links, and a search input.

## 8. About Page (`app/gioi-thieu`)

The about page presents the GAIA/Celestetic distributor story with a mobile-first editorial layout:

- Sticky topbar/header treatment.
- Animated hero section.
- Mission/vision cards.
- Criteria/values cards.
- Dark brand/story sections.
- Footer with updated GAIA Cosmeceuticals contact details.

`app/gioi-thieu/layout.tsx` supplies page-specific metadata using GAIA Cosmeceuticals naming.

## 9. Product Listing (`app/san-pham`)

`app/san-pham/page.tsx` renders the product catalog from `app/data/danh-sach.json`.

Current behavior:

- Search input filters products.
- Product cards link to `/san-pham/[slug]`.
- Intro copy identifies products as distributed by GAIA Cosmeceuticals.

`app/san-pham/layout.tsx` supplies page metadata.

## 10. Product Detail (`app/san-pham/[slug]`)

Product detail pages are generated from `app/data/danh-sach.json`.

`app/san-pham/[slug]/layout.tsx`:

- Implements `generateStaticParams`.
- Implements dynamic metadata per product.
- Uses product image for Open Graph/Twitter previews.

`app/san-pham/[slug]/page.tsx`:

- Reads route slug with `useParams`.
- Finds the product in JSON.
- Shows not-found UI if slug is invalid.
- Renders Product JSON-LD.
- Displays product image, product name, quantity controls, CTA buttons, accordions for ingredients/usage/application/reviews, related products, sticky buy bar, and company footer.

Known current limitation: there is no real cart, checkout, pricing, inventory, or payment integration.

## 11. Blog Detail (`app/blog/[slug]`)

Blog detail pages are resolved from `app/data/blog-posts.ts`.

Current behavior:

- Invalid slugs render a not-found style page.
- Articles display tag, title, description, image, intro, section blocks, and a GAIA Cosmeceuticals advisory note.
- Homepage treatment previews link to treatment blog slugs.

## 12. Current Contact Information

Use this as the canonical company/contact data unless updated by the owner:

```txt
Logo / brand text: GAIA COSMECEUTICALS
Company name: CÔNG TY TNHH TM & DV GAIA VIỆT NAM
Address: Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội
Hotline: 0932471988
Email: info@gaiacosmetics.vn
```

## 13. Known Follow-Ups

- Fill in real tax code, issue date, and issuing authority when available.
- Replace remaining placeholder social icons/links with real brand channels.
- Add real policy pages if footer support links should point to dedicated pages.
- Consider extracting repeated footer data/layout into a reusable component if more pages need the same exact footer.
- Consider adding real e-commerce behavior: prices, cart state, checkout, inventory, and order submission.
