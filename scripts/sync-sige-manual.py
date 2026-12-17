"""Refresh embedded Sige guides without moving board-specific manual sections."""
from pathlib import Path
import re
import sys
import unicodedata


ROOT = Path(__file__).resolve().parents[1]
LOCALES = ('en', 'zh', 'de', 'es', 'fr', 'ja', 'ko', 'pt', 'ru')
START = '<!-- SIGE_MANUAL_START -->'
END = '<!-- SIGE_MANUAL_END -->'
INTERFACES = '<span id="sige-manual-doc-section-3"'
PREPARATION = re.compile(
    r'^<span id="sige-manual-doc-section-1" [^\n]*\n.*?(?=^<span id="sige-manual-doc-section-2" )',
    re.MULTILINE | re.DOTALL,
)


def board_section(slug, level):
    return re.compile(
        rf'^#{{{level}}} [^\n]*\{{#sige-manual-(?:{slug})\}}\n.*?'
        rf'(?=^#{{1,{level}}} [^\n]*\{{#sige-manual-|^{END})',
        re.MULTILINE | re.DOTALL,
    )


CAMERA = board_section('usb-camera|usb-摄像头', 5)
MIPI_CSI = board_section('mipi-csi|mipicsi', 4)
AUDIO = board_section('audio|音频', 4)
FAN = board_section('fan', 4)
WIRING = board_section('wiring-armbian-instructions|wiring-armbian-的方法', 5)


def slug(title):
    title = re.sub(r'<[^>]*>', '', title).lower()
    return ''.join(c for c in title if c in '-_ ' or unicodedata.category(c)[0] in 'LN').replace(' ', '-')


def embedded_guide(source):
    body = source[source.index('\n# ') + 1:]
    fence = False
    counts = {}
    mapping = {}
    lines = []
    for line in body.splitlines(keepends=True):
        if line.startswith('```'):
            fence = not fence
        match = re.match(r'^(#{1,6})\s+(.+?)(?:\s+\{#([^}]+)\})?\s*$', line) if not fence else None
        if match:
            level, title, explicit_id = match.groups()
            key = explicit_id or slug(title)
            index = counts.get(key, 0)
            counts[key] = index + 1
            old = key + (f'-{index}' if index else '')
            mapping[old] = 'sige-manual-' + old
            line = '#' * min(6, len(level) + 1) + ' ' + title + ' {#' + mapping[old] + '}\n'
        lines.append(line)
    body = ''.join(lines).replace('id="doc-section-', 'id="sige-manual-doc-section-')
    body = body.replace('href="#doc-section-', 'href="#sige-manual-doc-section-')
    for old, new in mapping.items():
        body = body.replace('](#' + old + ')', '](#' + new + ')').replace('href="#' + old + '"', 'href="#' + new + '"')
    if body.count(INTERFACES) != 1:
        raise ValueError('Missing Sige interface chapter')
    # Preserve the local title, introductory note and product navigation anchor.
    return body.split('\n', 1)[1].rstrip() + '\n\n' + END


def sync_board(path, model, guide):
    text = path.read_text(encoding='utf-8')
    if text.count(START) != 1 or text.count(END) != 1:
        raise ValueError(f'Expected one Sige manual block in {path}')
    prefix, rest = text.split(START)
    manual, suffix = rest.split(END)
    header = re.search(r'^## [^\n]*\{#sige-manual-[^}]+\}\n', manual, re.M)
    tests = re.search(r'^## [^\n]*\n\n(?=<span id="sige-manual-doc-section-3")', manual, re.M)
    if not header or not tests:
        raise ValueError(f'Missing localized manual or test heading in {path}')
    block = manual[:header.end()] + guide.replace(INTERFACES, tests[0] + INTERFACES, 1)
    sections = [PREPARATION, CAMERA]
    if model in (1, 5, 7):
        sections.append(AUDIO)
    if model in (5, 7):
        sections.append(MIPI_CSI)
    if model in (1, 5):
        sections.append(WIRING)
    if model == 5:
        sections.append(FAN)
        block = re.sub(
            r'^(!\[[^\]\n]*\]\((/img/general-tutorial/display-10-hd\.png)\))[ \t]*$',
            r'<div className="sige5-dsi-wiring">\n\n[\1](\2)\n\n</div>',
            block, flags=re.M,
        )
    for section in sections:
        original = section.search(manual + END)
        if not original or not section.search(block):
            raise ValueError(f'Missing board-specific section in {path}: {section.pattern}')
        block = section.sub(lambda _: original[0], block, count=1)
    updated = prefix + START + block + suffix
    if text != updated:
        path.write_text(updated, encoding='utf-8')


def sync(lang):
    if lang not in LOCALES:
        raise ValueError(f'Unknown locale: {lang}')
    root = ROOT / ('docs' if lang == 'en' else f'i18n/{lang}/docusaurus-plugin-content-docs/current') / 'main'
    guide = embedded_guide((root / 'Getting Started/sige-family-started.md').read_text(encoding='utf-8'))
    for model in (1, 3, 5, 7):
        path = root / f'ArmSoM Product/sige{model}.md'
        sync_board(path, model, guide)
        print(path.name, lang)


if __name__ == '__main__':
    # An optional list of locale codes limits the refresh to their local sources.
    for locale in sys.argv[1:] or LOCALES:
        sync(locale)
