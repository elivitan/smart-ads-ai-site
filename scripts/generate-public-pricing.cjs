#!/usr/bin/env node
// AUTONOMY-STATE: read-only — renders public plan facts; no provider, account or billing operations.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const PLAN_KEYS = ['free', 'starter', 'pro', 'premium', 'enterprise'];
const escape = text => String(text).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const number = value => Number(value).toLocaleString('en-US');

function validateCatalog(catalog) {
  assert.equal(catalog.schemaVersion, 1, 'Unknown catalog schema');
  assert.equal(catalog.billing.currency, 'USD');
  assert.ok(Number.isInteger(catalog.billing.intervalDays) && catalog.billing.intervalDays > 0);
  assert.ok(Number.isInteger(catalog.billing.firstPaidTrialDays) && catalog.billing.firstPaidTrialDays >= 0);
  assert.equal(catalog.billing.storesPerInstallation, 1);
  assert.equal(catalog.billing.adSpendIncluded, false);
  assert.equal(catalog.billing.trialMonthlyMediaAllowanceIncluded, false);
  assert.equal(catalog.billing.activationRequiresShopifyApproval, true);
  assert.deepEqual(catalog.plans.map(plan => plan.key), PLAN_KEYS, 'Missing, duplicate or unknown plan');
  for (const plan of catalog.plans) {
    assert.ok(typeof plan.name === 'string' && plan.name.length > 0);
    assert.ok(typeof plan.priceUsd === 'number' && Number.isFinite(plan.priceUsd) && plan.priceUsd >= 0);
    assert.ok(Number.isInteger(plan.trialDays) && plan.trialDays >= 0);
    for (const key of ['maxProducts', 'maxCampaigns', 'monthlyAiCredits']) {
      assert.ok(Number.isInteger(plan.features[key]) && plan.features[key] >= (key === 'monthlyAiCredits' ? 0 : -1));
    }
    for (const key of ['textAi', 'visionAi', 'voiceTts', 'chatReplies', 'competitorIntel', 'multiStore', 'prioritySupport', 'whitelabel']) assert.equal(typeof plan.features[key], 'boolean');
    for (const key of ['seoPro', 'creativePro', 'aiChatReplies', 'trendCreative', 'unlimitedCredits']) assert.equal(typeof plan.entitlements[key], 'boolean');
  }
  assert.equal(catalog.plans[0].priceUsd, 0);
  assert.ok(catalog.plans.slice(1).every(plan => plan.priceUsd > 0));
  assert.ok(Array.isArray(catalog.creditPacks) && catalog.creditPacks.length > 0);
  for (const pack of catalog.creditPacks) {
    assert.ok(Number.isInteger(pack.credits) && pack.credits > 0);
    assert.ok(Number.isFinite(Number(pack.priceUsd)) && Number(pack.priceUsd) > 0);
  }
  return catalog;
}

function featureLines(plan) {
  const f = plan.features;
  const lines = [
    f.maxProducts === -1 ? 'Unlimited product slots' : 'Up to ' + number(f.maxProducts) + ' products',
    f.maxCampaigns === -1 ? 'Unlimited active campaign slots' : f.maxCampaigns === 0 ? 'No active campaigns' : 'Up to ' + number(f.maxCampaigns) + ' active campaigns',
    f.monthlyAiCredits === 0 ? 'No monthly AI credits' : number(f.monthlyAiCredits) + ' AI credits / month after trial',
    'Store and catalog recommendations',
  ];
  if (plan.key === 'free') lines.push('Budget simulator', 'Google rank tracking');
  if (f.textAi && plan.priceUsd > 0) lines.push('AI copy tools');
  if (plan.entitlements.seoPro) lines.push('SEO Pro workbench');
  if (plan.entitlements.creativePro) lines.push('Pro creative studio tools');
  if (f.chatReplies && plan.entitlements.aiChatReplies) lines.push('AI chat replies on eligible connected channels');
  if (f.competitorIntel) lines.push('Competitor intelligence');
  if (plan.entitlements.trendCreative) lines.push('Trend-to-creative tools when enabled');
  if (f.multiStore) lines.push('Multi-store management');
  if (f.whitelabel) lines.push('White-label reports');
  lines.push(f.prioritySupport ? 'Priority support' : 'Email support');
  return lines;
}

function renderCard(plan, catalog) {
  const highlighted = plan.key === 'pro';
  const description = plan.priceUsd === 0 ? 'Explore your catalog' : plan.key === 'starter'
    ? catalog.billing.firstPaidTrialDays + '-day trial on your first paid subscription' : 'One Shopify store per installation';
  return '            <div class="price-card' + (highlighted ? ' featured' : '') + '" data-plan="' + escape(plan.key) + '">\n'
    + (highlighted ? '                <div class="price-badge">Most Popular</div>\n' : '')
    + '                <div class="price-name">' + escape(plan.priceUsd === 0 ? plan.name + ' Preview' : plan.name) + '</div>\n'
    + '                <div class="price-amount">$' + number(plan.priceUsd) + (plan.priceUsd > 0 ? '<span>/mo</span>' : '') + '</div>\n'
    + '                <div class="price-desc">' + escape(description) + '</div>\n'
    + '                <ul class="price-features">\n'
    + featureLines(plan).map(line => '                    <li>' + escape(line) + '</li>').join('\n') + '\n'
    + '                </ul>\n'
    + '                <a href="https://apps.shopify.com/bamzal" class="price-btn price-btn-' + (highlighted ? 'primary' : 'outline') + '">' + (plan.priceUsd === 0 ? 'Get Started Free' : 'Get Started') + '</a>\n'
    + (plan.key === 'enterprise' ? '                <a href="/contact" style="margin-top:12px;text-align:center;">Discuss your requirements</a>\n' : '')
    + '            </div>';
}

function trialText(catalog) {
  return 'Your first paid subscription is eligible for a ' + catalog.billing.firstPaidTrialDays + '-day free trial. A previous paid subscription does not receive another trial when you change plans or reinstall. Monthly media credits and unlimited eligible media generation on Enterprise become available with an active paid subscription after the trial. Purchased AI credit packs can be used during the trial. Shopify shows the trial, next billing date, and charge before you approve.';
}

function planTerms(catalog) {
  const f = catalog.plans.map(plan => plan.features);
  return 'Prices are in USD. Paid subscriptions are billed every ' + catalog.billing.intervalDays + ' days through Shopify. Each installation connects one Shopify store. '
    + (f.every(plan => !plan.multiStore && !plan.whitelabel) ? 'Multi-store management and white-label reports are not included in these plans. ' : '')
    + 'Ad spend is billed separately by the advertising platforms. Your connected account, permissions, action eligibility and enabled features determine availability; choosing a plan does not enable autonomous execution. Review Shopify\'s approval screen for your exact terms.';
}

function renderGrid(catalog, compact) {
  const plans = compact ? catalog.plans.slice(0, 3) : catalog.plans;
  return '        <div class="pricing-grid">\n' + plans.map(plan => renderCard(plan, catalog)).join('\n') + '\n        </div>\n'
    + '        <p class="plan-terms">' + escape(planTerms(catalog)) + '</p>\n'
    + '        <p class="plan-terms">' + escape(trialText(catalog)) + '</p>'
    + (compact ? '\n        <p class="plan-terms"><a href="/pricing">Compare all five plans and AI credit packs</a></p>' : '');
}

function renderCredits(catalog) {
  const allowances = catalog.plans.filter(plan => plan.priceUsd > 0).map(plan => plan.name + ' ' + number(plan.features.monthlyAiCredits)).join(', ');
  const packs = catalog.creditPacks.map(pack => number(pack.credits) + ' credits for $' + Number(pack.priceUsd).toFixed(2)).join('; ');
  const uncapped = catalog.plans.filter(plan => plan.entitlements.unlimitedCredits).map(plan => plan.name).join(', ');
  return '<p>' + escape('Monthly AI allocations after the trial: ' + allowances + '. Free includes no monthly AI credits. Credit use varies by action; credits are not a fixed number of images or videos. Check the in-app cost before confirming. Additional AI credit packs: ' + packs + ', purchased separately through Shopify. These packs fund eligible AI generation, not additional product scans.') + '</p>'
    + (uncapped ? '\n<p>' + escape('Eligible media tools have no monthly credit cap on an active ' + uncapped + ' subscription after its trial has cleared. Provider availability, permissions and action safeguards still apply. This does not remove caps for every other feature.') + '</p>' : '');
}

function renderOffers(catalog) {
  return '    <script type="application/ld+json">\n' + JSON.stringify({
    '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Bamzal', url: 'https://bamzal.com',
    applicationCategory: 'BusinessApplication', operatingSystem: 'Web', offers: catalog.plans.map(plan => ({
      '@type': 'Offer', name: plan.name, price: String(plan.priceUsd), priceCurrency: catalog.billing.currency,
      description: plan.priceUsd > 0 ? 'One installed store; billed every ' + catalog.billing.intervalDays + ' days. Ad spend separate.' : 'Free catalog preview',
    })),
  }, null, 2).replace(/</g, '\\u003c') + '\n    </script>';
}

function replaceRegion(html, name, body) {
  const start = '<!-- public-pricing:' + name + ':start -->';
  const end = '<!-- public-pricing:' + name + ':end -->';
  const pattern = new RegExp(start + '[\\s\\S]*?' + end, 'g');
  assert.ok(html.includes(start) && html.includes(end), 'Missing region ' + name);
  return html.replace(pattern, start + '\n' + body + '\n' + end);
}

function renderPages(root, catalog) {
  validateCatalog(catalog);
  const paid = catalog.plans.filter(plan => plan.priceUsd > 0);
  const min = Math.min(...paid.map(plan => plan.priceUsd));
  const max = Math.max(...paid.map(plan => plan.priceUsd));
  const example = paid[0].name + ' ($' + number(paid[0].priceUsd) + '/mo)';
  const output = {};
  for (const filename of ['pricing.html', 'index.html', 'product.html', 'demo.html']) {
    let html = fs.readFileSync(path.join(root, filename), 'utf8');
    if (filename === 'pricing.html') {
      html = replaceRegion(html, 'cards', renderGrid(catalog, false));
      html = replaceRegion(html, 'offers', renderOffers(catalog));
      html = replaceRegion(html, 'credits', renderCredits(catalog));
      html = replaceRegion(html, 'trial', '<p>' + escape(trialText(catalog)) + '</p>');
      html = html.replace(/Paid plans from \$[\d,.]+\/mo\./g, 'Paid plans from $' + number(min) + '/mo.');
    } else if (filename === 'index.html') {
      html = replaceRegion(html, 'home', renderGrid(catalog, true));
      html = replaceRegion(html, 'from', '$' + number(min));
      html = replaceRegion(html, 'example', escape(example));
    } else if (filename === 'product.html') {
      html = replaceRegion(html, 'from', '$' + number(min));
      html = replaceRegion(html, 'range', '$' + number(min) + '–$' + number(max));
    } else html = replaceRegion(html, 'example', escape(example));
    output[filename] = html;
  }
  return output;
}

function main(args = process.argv.slice(2)) {
  const root = path.resolve(__dirname, '..');
  const check = args.includes('--check');
  const catalogIndex = args.indexOf('--catalog');
  if (catalogIndex >= 0 && !args[catalogIndex + 1]) throw Error('--catalog requires the app export path');
  const source = catalogIndex >= 0 ? path.resolve(args[catalogIndex + 1]) : path.join(root, 'bamzal-plan-catalog.json');
  const catalog = validateCatalog(JSON.parse(fs.readFileSync(source, 'utf8')));
  const outputs = { 'bamzal-plan-catalog.json': JSON.stringify(catalog, null, 2) + '\n', ...renderPages(root, catalog) };
  for (const [file, expected] of Object.entries(outputs)) {
    const target = path.join(root, file);
    if (check) assert.equal(fs.readFileSync(target, 'utf8'), expected, file + ' differs from the app catalog; regenerate public pricing');
    else fs.writeFileSync(target, expected);
  }
  console.log(check ? 'Public pricing, structured offers and trial terms match the app catalog.' : 'Generated public pricing from the app catalog.');
}
module.exports = { validateCatalog, featureLines, renderCard, renderGrid, renderCredits, renderOffers, renderPages, main };
if (require.main === module) main();
