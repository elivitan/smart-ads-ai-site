// AUTONOMY-STATE: test — public pricing must match the billing catalog and must not promote inactive capabilities.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { validateCatalog, featureLines, renderCard, renderOffers, renderPages } = require('./generate-public-pricing.cjs');
const root = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'bamzal-plan-catalog.json'), 'utf8'));

test('all published prices and numeric allowances come from the billing catalog', () => {
  validateCatalog(catalog);
  const offers = JSON.parse(renderOffers(catalog).replace(/^\s*<script[^>]*>/, '').replace(/<\/script>\s*$/, '')).offers;
  assert.deepEqual(offers.map(offer => [offer.name, Number(offer.price)]), catalog.plans.map(plan => [plan.name, plan.priceUsd]));
  for (const plan of catalog.plans) {
    const card = renderCard(plan, catalog);
    assert.ok(card.includes('data-plan="' + plan.key + '"'));
    assert.ok(card.includes('>$' + plan.priceUsd.toLocaleString('en-US')));
    assert.ok(!card.includes('Contact Sales'));
    assert.ok(card.includes('https://apps.shopify.com/bamzal'));
    assert.ok(!/dedicated|sonnet|custom models|custom integrations|unlimited everything/i.test(card));
    assert.ok(!featureLines(plan).includes('Multi-store management'));
    assert.ok(!featureLines(plan).includes('White-label reports'));
  }
});

test('the static fallback pages are complete and identical to generated output, without browser JavaScript', () => {
  for (const [file, expected] of Object.entries(renderPages(root, catalog))) assert.equal(fs.readFileSync(path.join(root, file), 'utf8'), expected, file);
  const html = fs.readFileSync(path.join(root, 'pricing.html'), 'utf8');
  assert.equal((html.match(/data-plan="/g) || []).length, catalog.plans.length);
  assert.ok(html.includes('billed every 30 days'));
  assert.ok(html.includes('Monthly media credits'));
  assert.ok(html.includes('Purchased AI credit packs can be used during the trial'));
  assert.ok(html.includes('active Enterprise subscription'));
  assert.ok(html.includes('Ad spend is billed separately'));
  for (const pack of catalog.creditPacks) assert.ok(html.includes(pack.credits.toLocaleString('en-US') + ' credits for $' + Number(pack.priceUsd).toFixed(2)));
  assert.equal((fs.readFileSync(path.join(root, 'index.html'), 'utf8').match(/data-plan="/g) || []).length, 3);
});

test('invalid prices, duplicate plans and non-boolean capabilities fail before publication', () => {
  for (const bad of [NaN, -1, '49']) {
    const changed = structuredClone(catalog); changed.plans[1].priceUsd = bad;
    assert.throws(() => validateCatalog(changed));
  }
  const duplicate = structuredClone(catalog); duplicate.plans[1].key = duplicate.plans[0].key;
  assert.throws(() => validateCatalog(duplicate));
  const falseString = structuredClone(catalog); falseString.plans[3].features.multiStore = 'false';
  assert.throws(() => validateCatalog(falseString));
});

test('catalog changes reach every price surface and descriptive content is escaped', () => {
  const changed = structuredClone(catalog); changed.plans[1].priceUsd = 59;
  const pages = renderPages(root, changed);
  assert.ok(pages['pricing.html'].includes('Paid plans from $59/mo.'));
  assert.ok(pages['index.html'].includes('Starter ($59/mo)'));
  assert.ok(pages['product.html'].includes('$59–$499'));
  assert.ok(pages['demo.html'].includes('Starter ($59/mo)'));
  const hostile = { ...catalog.plans[1], name: '<script>alert(1)</script>' };
  assert.ok(!renderCard(hostile, catalog).includes('<script>'));
  changed.plans[1] = hostile;
  assert.ok(!renderOffers(changed).includes('</script>alert'));
});
