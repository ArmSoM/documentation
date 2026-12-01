import messages from '@site/src/data/locales-ui.json';

export default function localizeText(locale, english, chinese) {
  if (locale === 'zh') return chinese || english;
  return messages[locale]?.[english] || english;
}
