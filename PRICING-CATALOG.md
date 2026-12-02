# Public pricing contract

The application's billing catalog is authoritative. Do not independently edit prices,
plan allowances, entitlement flags or credit-pack prices in this repository.

1. In the app checkout, run `node scripts/generate-public-plan-catalog.cjs`.
2. In this site checkout, run `node scripts/generate-public-pricing.cjs --catalog /absolute/path/to/app/public/bamzal-plan-catalog.json`.
3. Run the same command with `--check` and run `node --test scripts/public-pricing.test.cjs`.
4. Review both application and site changes before deployment. The app export and the
   copy committed here must match for the release; do not substitute a live merchant response.

The generator updates the pricing cards on the homepage and pricing page, structured
offers, trial and credit-pack terms, starting prices, and the sample subscription labels.
All output is static HTML, so pricing remains readable without browser JavaScript.
Only marked public-pricing regions and pricing metadata are generated. Product content
and account actions stay outside the generator.

CI checks the committed static pages against the exported catalog. The release check
with `--catalog` additionally verifies that both repositories use the exact same export.
There are no runtime fetches, credentials, package installs or provider writes.
