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

test('Book page renders side-by-side "Buy Digital · $6.99" and "Buy Amazon · $16.99" Hero CTAs plus Order section CTAs', () => {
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

  assert.equal(html.includes('Buy Digital · $6.99'), true, 'Expected concise "Buy Digital · $6.99" Hero button');
  assert.equal(html.includes('Buy Digital · $6.99 USD'), false, 'Expected USD dropped from Hero Buy Digital button');
  assert.equal(html.includes('Buy Amazon · $16.99'), true, 'Expected concise "Buy Amazon · $16.99" Hero button');
  assert.equal(html.includes('Buy Amazon · $16.99 USD'), false, 'Expected USD dropped from Hero Buy Amazon button');
  assert.equal(jsonLd.includes(stripeUrl), true, 'Expected JSON-LD offers to include Stripe digital offer');
  assert.equal(jsonLd.includes(amazonUrl), true, 'Expected JSON-LD offers to include Amazon paperback offer');
});

test('Book page applies all requested UI removals while preserving Author badge, lakeside cover, and verbatim EPUB copy', () => {
  const { html, jsonLd } = renderWithRouter(<Book />, '/books/the-patterns-we-love-by');

  // 1 & 2: Remove Studio Edition / Back Cover overlay pill on photo, keep Author Sheri-Rae badge
  assert.equal(html.includes('>Studio Edition<'), false, 'Expected Studio Edition photo pill to be removed');
  assert.equal(html.includes('>Back Cover<'), false, 'Expected Back Cover photo pill to be removed');
  assert.equal(html.includes('>Author<'), true, 'Expected Author badge to remain on cover photo');
  assert.equal(html.includes('>Sheri-Rae<'), true, 'Expected Sheri-Rae name to remain on Author badge');

  // 4: Remove Guided Exploration footer under all 8 chapter cards & increase chapter headline/body font sizes
  assert.equal(html.includes('Guided Exploration'), false, 'Expected Guided Exploration footer removed from chapter cards');
  assert.equal(html.includes('text-xl md:text-2xl font-serif'), true, 'Expected increased chapter headline font size');
  assert.equal(html.includes('text-sm md:text-base font-body'), true, 'Expected increased chapter body font size');

  // 5 & 6: Remove Companion Workbook eyebrow pill and remove public free workbook download button/link
  assert.equal(
    html.includes('>Companion Workbook<'),
    false,
    'Expected Companion Workbook eyebrow pill removed',
  );
  assert.equal(
    html.includes('Download Free Companion Workbook'),
    false,
    'Expected free workbook download button removed from Book page',
  );
  assert.equal(
    html.includes('/downloads/The-Patterns-We-Love-By-Companion-Workbook.pdf'),
    false,
    'Expected public workbook PDF link removed from Book page',
  );

  // 7 & 8: Remove Universal E-Reader Format pill and duplicate reader pills, while keeping verbatim EPUB copy
  assert.equal(
    html.includes('Universal E-Reader Format'),
    false,
    'Expected Universal E-Reader Format pill removed',
  );
  assert.equal(
    html.includes('>Apple Books<'),
    false,
    'Expected duplicate Apple Books pill removed below compatibility sentence',
  );
  assert.equal(
    html.includes('>Kobo<'),
    false,
    'Expected duplicate Kobo pill removed below compatibility sentence',
  );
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

  // Cover assets
  assert.equal(html.includes('/images/book-cover-lakeside.jpg'), true, 'Expected new lakeside cover JPG');
  assert.equal(html.includes('/images/book-cover-lakeside.webp'), true, 'Expected new lakeside cover WebP');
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
});

test('BookDownload page does not expose workbook download before Stripe purchase verification', () => {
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
    html.includes('The-Patterns-We-Love-By-Companion-Workbook.pdf'),
    false,
    'Expected BookDownload missing-session state NOT to expose unverified workbook download link',
  );
});

test('Both EPUB book and 88-page Workbook PDF are stored inside protected-downloads and served only after Stripe verification', () => {
  const rootDir = process.cwd();
  const epubPath = path.join(rootDir, 'public', 'protected-downloads', 'The_Patterns_We_Love_By_Formatted.epub');
  const protectedWorkbookPath = path.join(
    rootDir,
    'public',
    'protected-downloads',
    'The-Patterns-We-Love-By-Companion-Workbook.pdf',
  );
  const publicWorkbookPath = path.join(
    rootDir,
    'public',
    'downloads',
    'The-Patterns-We-Love-By-Companion-Workbook.pdf',
  );
  const protectedHtaccess = path.join(rootDir, 'public', 'protected-downloads', '.htaccess');
  const rootHtaccess = path.join(rootDir, 'public', '.htaccess');
  const phpEndpoint = path.join(rootDir, 'public', 'api', 'ebook-delivery.php');

  assert.equal(fs.existsSync(epubPath), true, 'Expected protected EPUB file to exist');
  assert.equal(fs.statSync(epubPath).size > 4_000_000, true, 'Expected full 4.1MB EPUB file');
  assert.equal(fs.existsSync(protectedWorkbookPath), true, 'Expected Workbook PDF inside protected-downloads/');
  assert.equal(fs.statSync(protectedWorkbookPath).size > 3_500_000, true, 'Expected full 3.67MB Workbook PDF file');
  assert.equal(fs.existsSync(publicWorkbookPath), false, 'Expected no public unverified Workbook PDF in public/downloads/');
  assert.equal(
    fs.readFileSync(protectedHtaccess, 'utf8').includes('Require all denied'),
    true,
    'Expected protected-downloads/.htaccess to deny all direct HTTP access',
  );
  assert.equal(
    fs.readFileSync(rootHtaccess, 'utf8').includes('RewriteRule ^(protected-downloads|downloads)(/|$) - [F,L]'),
    true,
    'Expected root .htaccess to return 403 Forbidden for protected-downloads and downloads',
  );

  const phpSource = fs.readFileSync(phpEndpoint, 'utf8');
  assert.equal(
    phpSource.includes("/protected-downloads/The-Patterns-We-Love-By-Companion-Workbook.pdf"),
    true,
    'Expected PHP endpoint to stream Workbook PDF from protected-downloads after payment verification',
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
