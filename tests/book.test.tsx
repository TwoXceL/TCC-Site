import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Book } from '../src/pages/Book';

function renderBookPage() {
  const helmetContext: { helmet?: Record<string, { toString(): string }> } = {};
  const html = renderToStaticMarkup(
    <HelmetProvider context={helmetContext}>
      <MemoryRouter initialEntries={['/books/the-patterns-we-love-by']}>
        <Book />
      </MemoryRouter>
    </HelmetProvider>,
  );
  const head = helmetContext.helmet
    ? Object.values(helmetContext.helmet)
        .map((entry) => entry.toString())
        .join('\n')
    : '';
  return { html, head };
}

test('Book page omits Stripe direct download buttons and offer while keeping Amazon paperback buttons', () => {
  const { html, head } = renderBookPage();

  // Stripe direct download link and CTAs must not appear in rendered HTML or JSON-LD head tags
  assert.equal(
    html.includes('buy.stripe.com'),
    false,
    'Expected rendered Book HTML not to include buy.stripe.com link',
  );
  assert.equal(
    head.includes('buy.stripe.com'),
    false,
    'Expected Book Helmet head / JSON-LD not to include buy.stripe.com offer',
  );
  assert.equal(
    html.includes('Get Digital Edition'),
    false,
    'Expected "Get Digital Edition" button to be removed',
  );
  assert.equal(
    html.includes('Instant Download'),
    false,
    'Expected "Instant Download" button/label to be removed',
  );
  assert.equal(
    html.includes('Direct Digital Download'),
    false,
    'Expected "Direct Digital Download" caption to be removed',
  );
  assert.equal(
    html.includes('every digital copy'),
    false,
    'Expected digital copy bundle claim to be removed while digital edition is offline',
  );

  // Amazon paperback link and CTA must remain present in both Hero and Order sections
  const amazonUrl = 'https://a.co/d/07JJ6e3E';
  const amazonLinkMatches = html.match(new RegExp(`href="${amazonUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`, 'g')) ?? [];
  assert.equal(
    amazonLinkMatches.length,
    2,
    `Expected Amazon paperback CTA in both Hero and Order sections (found ${amazonLinkMatches.length})`,
  );
  assert.equal(
    html.includes('Order Paperback on Amazon'),
    true,
    'Expected "Order Paperback on Amazon" button text to remain visible',
  );
});
