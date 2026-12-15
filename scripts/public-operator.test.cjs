const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const pages = fs.readdirSync(root).filter(file => file.endsWith('.html') && !/^google[\da-f]+\.html$/i.test(file));

test('public pages and the guide template identify the same operator', () => {
  for (const file of [...pages, '_build_guides2.py']) {
    const source = read(file);
    assert.match(source, /Bamzal Ltd\.<br>/, file);
    assert.match(source, /&copy; \d{4} Bamzal Ltd\. All rights reserved\./, file);
    const withoutRegistration = file === 'privacy.html'
      ? source.replace(/<strong>Vitan Yazmut<\/strong> \(Meta Business ID \d+\)/, '')
      : source;
    assert.doesNotMatch(withoutRegistration, /Vitan Yazmut|sole proprietorship|Bamzal Ltd\.\./i, file);
  }
});

test('organization metadata and service agreements name the operator, distinct from the Meta registration', () => {
  for (const file of ['index.html', 'company.html']) {
    const schemas = [...read(file).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map(match => JSON.parse(match[1]));
    assert.equal(schemas.find(schema => schema['@type'] === 'Organization')?.legalName, 'Bamzal Ltd.', file);
  }
  assert.match(read('terms.html'), /operated by Bamzal Ltd\./);
  assert.match(read('dpa.html'), /Bamzal Ltd\. \("Processor"/);
  assert.match(read('data-deletion.html'), /<p>Bamzal Ltd\. \("Bamzal,/);
  const privacy = read('privacy.html');
  assert.match(privacy, /Bamzal Ltd\.[^<]*operates the Bamzal platform/);
  const registration = privacy.match(/Meta registration[^<]*<strong>Vitan Yazmut<\/strong> \(Meta Business ID (\d+)\)/);
  assert.ok(registration);
  assert.ok(read('company.html').includes(registration[1]));
});
