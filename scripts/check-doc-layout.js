// Compare localized document structure while allowing translated prose and regional downloads.
const fs = require('fs');
const path = require('path');
const {isDeepStrictEqual} = require('util');
const {i18n} = require('../docusaurus.config');

const root = path.join(__dirname, '..');
const reference = 'zh';
function mainDir(locale) {
  return locale === i18n.defaultLocale
    ? path.join(root, 'docs', 'main')
    : path.join(root, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current', 'main');
}

function layout(file) {
  const source = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const directory = source.match(/^directory:\n((?:[ \t]+.+\n)+)/m)?.[1] ?? '';
  const home = source.match(/<HomeTasks\b[^>]*\/>/)?.[0] ?? '';
  const attr = (tag, name) => tag.match(new RegExp('\\b' + name + '=["\']([^"\']+)["\']'))?.[1];
  return {
    slug: source.match(/^slug:\s*(.+)$/m)?.[1].trim(),
    tasks: [...home.matchAll(/\b(\w+)\s*=\s*\{\[/g)].map(m => m[1]).sort(),
    groups: [...source.matchAll(/<CategoryDocCards\b[^>]*\/>/g)]
      .map(([tag]) => [attr(tag, 'section'), attr(tag, 'group')]),
    entries: [...directory.matchAll(/^ +([^:\n]+): .*summary:/gm)].map(m => m[1]).sort(),
    faq: [...source.matchAll(/<details\b[^>]*armsom-directory-faq[^>]*>/g)]
      .map(([tag]) => /\bopen\b/.test(tag)),
    product: [...source.matchAll(/<(ProductIntro|ProductAccessories|FlashOptions)\b[^>]*\/>/g)]
      .map(([tag, component]) => [component, attr(tag, 'model')]),
  };
}

const folders = ['.', 'ArmSoM Product'];
const files = folders.flatMap(folder => fs.readdirSync(path.join(mainDir(reference), folder))
  .filter(name => name.endsWith('.md'))
  .map(name => path.join(folder, name)));
const translations = i18n.locales.filter(lang => lang !== reference);
let failures = 0;
for (const file of files) {
  const expected = layout(path.join(mainDir(reference), file));
  for (const locale of translations) {
    const target = path.join(mainDir(locale), file);
    const actual = fs.existsSync(target) ? layout(target) : null;
    if (isDeepStrictEqual(actual, expected)) continue;
    const fields = actual
      ? Object.keys(expected).filter(key => !isDeepStrictEqual(expected[key], actual[key])).join(', ')
      : 'missing file';
    console.error(locale, file, fields);
    failures++;
  }
}
console.log('Compared', files.length, 'pages per locale against', reference, 'in', translations.length, 'translations.');
if (failures) process.exitCode = 1;
