# Digital Edition EPUB, Lakeside Cover & Verified Stripe Download Implementation Plan

> **For agentic workers:** Executed inline with strict TDD (`test-driven-development`), `requesting-code-review`, and live verification (`verification-before-completion`).

**Goal:** Restore the $6.99 USD Stripe Digital Edition purchase button on `/books/the-patterns-we-love-by` with Sheri's "Digital Edition | Instant Access" EPUB copy and new lakeside cover photo, and add a Stripe-verified post-checkout download flow (`/books/download` + `/api/ebook-delivery.php`) protecting `The_Patterns_We_Love_By_Formatted.epub`.

**Architecture:**
1. Store `The_Patterns_We_Love_By_Formatted.epub` inside `public/protected-downloads/` guarded by two Apache layers (`public/protected-downloads/.htaccess` `Require all denied` and root `public/.htaccess` `RewriteRule ^protected-downloads(/|$) - [F,L]`), plus `RewriteRule ^api/ - [L]` so `/api/ebook-delivery.php` runs directly on Hostinger PHP.
2. `public/api/ebook-delivery.php` verifies `session_id` (`cs_live_*` / `cs_test_*`) via Stripe REST API (`GET https://api.stripe.com/v1/checkout/sessions/{id}`) using a secret/restricted key loaded from environment or outside `public_html` (`/home/u756357356/domains/theconsciouscollective.ca/stripe-config.php`), failing loudly (HTTP 400/403/502/503) when unconfigured or unpaid, and streaming the EPUB (plus optional future Companion Workbook PDF when added) only when `payment_status === 'paid'`.
3. `src/pages/Book.tsx` restores `$6.99 USD` (launch special, regular `$8.99 USD`) Stripe CTAs alongside the `$16.99 USD` Amazon Paperback CTA, renders Sheri's verbatim "Digital Edition | Instant Access" copy, and displays the new `1024x682` lakeside cover photo (`.jpg` + `.webp`) without cropping out the book or coffee mug. `src/pages/BookDownload.tsx` provides the `/books/download` post-payment UI.

**Tech Stack:** React 19, TypeScript, Vite 6, Tailwind CSS 4, PHP 8 (`curl`), Apache `.htaccess`.

## Global Constraints
- Zero simulated fallbacks: `ebook-delivery.php` must return explicit HTTP 400/403/502/503 errors if `session_id` is missing/invalid, Stripe key is unconfigured, or `payment_status !== 'paid'`.
- Humanizer compliance: preserve Sheri's provided copy verbatim; keep new UI strings direct with zero em dashes or AI filler; SVG icons only (no emojis).
- Stripe URL: `https://buy.stripe.com/28EeVf1qZ40Ia8ubmm1B600`, digital price `$6.99 USD` (regular `$8.99 USD`), Amazon paperback `$16.99 USD` (`https://a.co/d/07JJ6e3E`).

## Review Focus
1. Direct HTTP GET to `/protected-downloads/The_Patterns_We_Love_By_Formatted.epub` must return HTTP 403 Forbidden on live Apache.
2. `/api/ebook-delivery.php` with missing or malformed `session_id` must return HTTP 400 JSON (never HTML fallback from SPA router).
3. `/api/ebook-delivery.php` before Stripe secret key is placed on server must fail loudly with HTTP 503 `STRIPE_KEY_MISSING` (never serve file unverified).
4. `/books/download` without `session_id` must render a clear missing-session error state with support email (`hello@theconsciouscollective.ca`) and `noindex, nofollow`.
5. New `1024x682` landscape cover image and `311x466` portrait back cover must both render without clipping the book cover.

---

### Task 1: Prepare Cover Image Assets & Protected EPUB Storage
- Copy uploaded cover JPG to `public/images/book-cover-lakeside.jpg` and generate `public/images/book-cover-lakeside.webp`.
- Copy uploaded EPUB to `public/protected-downloads/The_Patterns_We_Love_By_Formatted.epub`.
- Create `public/protected-downloads/.htaccess` and update `public/.htaccess` to block `/protected-downloads` (`403`) and pass `/api/` straight to PHP.

### Task 2: TDD Tests for `Book` and `BookDownload` Pages & Delivery Config
- Update `tests/book.test.tsx` (RED) asserting:
  - Stripe link `https://buy.stripe.com/28EeVf1qZ40Ia8ubmm1B600` and `$6.99 USD` / `$8.99 USD` pricing appear in Hero, Order section, and JSON-LD `offers` alongside Amazon `$16.99 USD`.
  - Sheri's exact "Digital Edition | Instant Access" copy and compatibility list (`Apple Books, Kobo, Google Play Books and Kindle (via Send to Kindle)`) render on `Book`.
  - New cover image `/images/book-cover-lakeside.jpg` and `.webp` render in gallery and `<Helmet>` `og:image` / JSON-LD `image` while `/images/book-back-cover-display.jpg` remains as the back cover slide.
  - `BookDownload` renders `noindex` meta tag and clean missing-session state when no `session_id` is in the URL.
  - `.htaccess` and `public/api/ebook-delivery.php` enforce strict session format validation, zero simulated fallback, and protected EPUB streaming.

### Task 3: Implement `Book.tsx`, `BookDownload.tsx`, `App.tsx`, and `public/api/ebook-delivery.php`
- Implement `Book.tsx` changes, `BookDownload.tsx` route (`/books/download`), `App.tsx` route registration, and `public/api/ebook-delivery.php`.
- Verify all tests (`npm test`), TypeScript (`npm run lint`), and production build (`npm run build`) pass.

### Task 4: Code Review & Live Hostinger Deployment + Verification
- Run independent code-reviewer subagent check against git diff.
- Deploy `dist/` to `theconsciouscollective.ca` via Hostinger MCP and verify live HTTPS responses for `/books/the-patterns-we-love-by`, `/books/download`, `/protected-downloads/The_Patterns_We_Love_By_Formatted.epub` (expect HTTP 403), and `/api/ebook-delivery.php` (expect real JSON error codes 400 / 503).
