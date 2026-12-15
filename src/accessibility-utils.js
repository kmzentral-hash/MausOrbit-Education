/** Search forms that tolerate accents and common German umlaut transliterations. */
export function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('de-DE')
    .replace(/ae/g, 'a')
    .replace(/oe/g, 'o')
    .replace(/ue/g, 'u');
}

export function containsSearchText(haystack, query) {
  const needle = normalizeSearchText(query).trim();
  return !needle || normalizeSearchText(haystack).includes(needle);
}
