import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const server = await createServer({ configFile: false, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, ws: false } });
try {
  const { default: i18n } = await server.ssrLoadModule('/src/i18n.js');
  if (!i18n.isInitialized) await new Promise(resolve => i18n.on('initialized', resolve));
  for (const language of ['en', 'ar']) {
    const expected = JSON.parse(await readFile(new URL('../src/locales/' + language + '/common.json', import.meta.url), 'utf8'));
    await i18n.changeLanguage(language);
    assert.equal(i18n.language, language);
    for (const key of ['home', 'tools', 'pricing', 'download']) assert.equal(i18n.t(key), expected[key]);
    console.log('PASS: existing ' + language + ' translation resources');
  }
  await i18n.changeLanguage('fr');
  const english = JSON.parse(await readFile(new URL('../src/locales/en/common.json', import.meta.url), 'utf8'));
  assert.equal(i18n.t('home'), english.home);
  console.log('PASS: English fallback');
} finally { await server.close(); }
