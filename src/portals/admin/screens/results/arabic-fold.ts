/** Folds the spelling variants Arabic names are typed with. */
export const fold = (value: string) =>
  value
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
