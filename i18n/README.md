# Documentation locales

The documentation has English (`en`) and Simplified Chinese (`zh`) source editions,
plus German (`de`), Japanese (`ja`), Russian (`ru`), Korean (`ko`), Spanish (`es`),
Portuguese (`pt`) and French (`fr`) preview translations.

The seven new editions were prepared from the English documentation on 2026-12-01.
They contain 82 Markdown documents per language. These are initial translations
for review, not independently validated hardware specifications.

## Maintenance rules

- Keep images and downloads shared with the English edition. Do not translate or
  regenerate diagrams, screenshots, pinout images or product photos for these editions.
- Preserve commands, code blocks, product identifiers, pin names, quantities, units,
  file paths and explicit heading IDs.
- Update all translated editions when a hardware fact changes. Review voltage limits,
  pin definitions, interface multiplexing and compatibility wording against the source.
- Keep `slug`, document IDs and directory structure aligned with English.
- Translate navbar, footer and sidebar catalogs as well as document prose.
- Keep the five `HomeTasks` labels in each translated `main-page.md`. Category
  overviews store short card labels and summaries in the `directory` front matter.
  Keep the same document keys and section groups as in the Chinese edition.
- Product navigation and flashing labels live in the `labels.js` files under
  `src/components/ProductIntro` and `src/components/FlashOptions`. Other shared
  interface translations are in `src/data/locales-ui.json`.
- Run `npm run audit:layout` to compare home, overview, FAQ and product components
  with the Chinese edition. Run `python scripts/sync-sige-manual.py` after editing
  the shared Sige manual to refresh its embedded copies in all locales.
- Build the complete site with `npm run build` when validating language-prefixed links.
  Docusaurus 2 single-locale builds use an unprefixed root and do not represent the
  full multilingual site's URL layout.

Before publishing, review representative product pages and instructions in each
language. Translation coverage and successful builds do not replace a native-language
technical review.
