import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Book } from '../src/pages/Book';
import { BookDownload } from '../src/pages/BookDownload';

function renderWithRouter(ui: React.ReactElement, initialEntry: string) {
  const html = renderToStaticMarkup(
    <HelmetProvider>
      <MemoryRouter initialEntries={[initialEntry]}>{ui}</MemoryRouter>
    </HelmetProvider>,
  );
  const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  const jsonLd = jsonLdMatch ? jsonLdMatch[1] : '';
  return { html, jsonLd };
}

test('Book page renders restored $6.99 USD Stripe Digital Edition CTAs alongside $16.99 USD Amazon Paperback CTAs', () => {
  const { html, jsonLd } = renderWithRouter(<Book />, '/books/the-patterns-we-love-by');

  const stripeUrl = 'https://buy.stripe.com/28EeVf1qZ40Ia8ubmm1B600';
  const amazonUrl = 'https://a.co/d/07JJ6e3E';

  const stripeMatches = html.match(new RegExp(`href="${stripeUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g')) ?? [];
  assert.equal(
    stripeMatches.length,
    2,
    `Expected Stripe digital CTA in both Hero and Order sections (found ${stripeMatches.length})`,
  );

  const amazonMatches = html.match(new RegExp(`href="${amazonUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g')) ?? [];
  assert.equal(
    amazonMatches.length,
    2,
    `Expected Amazon paperback CTA in both Hero and Order sections (found ${amazonMatches.length})`,
  );

  assert.equal(html.includes('$6.99 USD'), true, 'Expected $6.99 USD launch digital price');
  assert.equal(html.includes('$8.99 USD'), true, 'Expected $8.99 USD regular digital price');
  assert.equal(html.includes('$16.99 USD'), true, 'Expected $16.99 USD paperback price');
  assert.equal(jsonLd.includes(stripeUrl), true, 'Expected JSON-LD offers to include Stripe digital offer');
  assert.equal(jsonLd.includes(amazonUrl), true, 'Expected JSON-LD offers to include Amazon paperback offer');
});

test('Book page includes verbatim Digital Edition | Instant Access EPUB copy and replaces Studio Edition cover with lakeside photo', () => {
  const { html, jsonLd } = renderWithRouter(<Book />, '/books/the-patterns-we-love-by');

  // Exact copy requested by Sheri
  assert.equal(
    html.includes('Digital Edition | Instant Access'),
    true,
    'Expected heading "Digital Edition | Instant Access"',
  );
  assert.equal(
    html.includes(
      'Available for immediate download in EPUB format, professionally formatted for a seamless reading experience across most popular e-readers, tablets, smartphones and compatible reading apps.',
    ),
    true,
    'Expected verbatim EPUB availability sentence',
  );
  assert.equal(
    html.includes('Adjust your text size, personalize your reading experience and explore at your own pace.'),
    true,
    'Expected verbatim reading experience sentence',
  );
  assert.equal(
    html.includes('Compatible with Apple Books, Kobo, Google Play Books and Kindle (via Send to Kindle).'),
    true,
    'Expected verbatim device compatibility sentence',
  );

  // New cover photo replaces old editorial hero while keeping back cover photo
  assert.equal(html.includes('/images/book-cover-lakeside.jpg'), true, 'Expected new lakeside cover JPG in gallery');
  assert.equal(html.includes('/images/book-cover-lakeside.webp'), true, 'Expected new lakeside cover WebP in gallery');
  assert.equal(
    html.includes('/images/book-3d-editorial-hero'),
    false,
    'Expected old wrong Studio Edition cover image to be removed from Book page',
  );
  assert.equal(
    html.includes('property="og:image" content="https://theconsciouscollective.ca/images/book-cover-lakeside.jpg"') &&
      jsonLd.includes('https://theconsciouscollective.ca/images/book-cover-lakeside.jpg'),
    true,
    'Expected og:image and JSON-LD image to reference new lakeside cover photo',
  );
  assert.equal(
    html.includes('/images/book-back-cover-display.jpg'),
    true,
    'Expected existing back cover thumbnail to remain in gallery',
  );

  // Free Companion Workbook PDF download link in the Workbook section
  assert.equal(
    html.includes('/downloads/The-Patterns-We-Love-By-Companion-Workbook.pdf'),
    true,
    'Expected free Companion Workbook PDF download button in the Workbook section',
  );
});

test('BookDownload page renders noindex meta and clear missing-session error state without session_id', () => {
  const { html } = renderWithRouter(<BookDownload />, '/books/download');

  assert.equal(
    html.includes('name="robots" content="noindex, nofollow"'),
    true,
    'Expected BookDownload page to emit noindex meta',
  );
  assert.equal(
    html.includes('hello@theconsciouscollective.ca'),
    true,
    'Expected support email fallback on missing session state',
  );
  assert.equal(
    html.includes('/downloads/The-Patterns-We-Love-By-Companion-Workbook.pdf'),
    true,
    'Expected free Companion Workbook link to also be accessible from download page',
  );
});

test('Protected EPUB, free Workbook PDF, and PHP Stripe verification endpoint exist with strict Apache protection and zero simulated fallbacks', () => {
  const rootDir = process.cwd();
  const epubPath = path.join(rootDir, 'public', 'protected-downloads', 'The_Patterns_We_Love_By_Formatted.epub');
  const workbookPath = path.join(rootDir, 'public', 'downloads', 'The-Patterns-We-Love-By-Companion-Workbook.pdf');
  const protectedHtaccess = path.join(rootDir, 'public', 'protected-downloads', '.htaccess');
  const rootHtaccess = path.join(rootDir, 'public', '.htaccess');
  const phpEndpoint = path.join(rootDir, 'public', 'api', 'ebook-delivery.php');

  assert.equal(fs.existsSync(epubPath), true, 'Expected protected EPUB file to exist');
  assert.equal(fs.statSync(epubPath).size > 4_000_000, true, 'Expected full 4.1MB EPUB file');
  assert.equal(fs.existsSync(workbookPath), true, 'Expected 88-page Companion Workbook PDF to exist');
  assert.equal(fs.statSync(workbookPath).size > 3_500_000, true, 'Expected full 3.67MB Workbook PDF file');
  assert.equal(
    fs.readFileSync(protectedHtaccess, 'utf8').includes('Require all denied'),
    true,
    'Expected protected-downloads/.htaccess to deny all direct HTTP access',
  );
  assert.equal(
    fs.readFileSync(rootHtaccess, 'utf8').includes('RewriteRule ^protected-downloads(/|$) - [F,L]'),
    true,
    'Expected root .htaccess to return 403 Forbidden for protected-downloads',
  );
  assert.equal(fs.existsSync(phpEndpoint), true, 'Expected public/api/ebook-delivery.php to exist');

  const phpSource = fs.readFileSync(phpEndpoint, 'utf8');
  assert.equal(
    phpSource.includes('https://api.stripe.com/v1/checkout/sessions/'),
    true,
    'Expected PHP endpoint to verify checkout session directly with Stripe API',
  );
  assert.equal(
    phpSource.includes("payment_status'] ?? '') !== 'paid'"),
    true,
    'Expected PHP endpoint to require payment_status === paid',
  );
  assert.equal(
    phpSource.includes('STRIPE_KEY_MISSING'),
    true,
    'Expected PHP endpoint to fail loudly with STRIPE_KEY_MISSING if server key is absent',
  );
});
