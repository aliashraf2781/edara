import type { Dict } from '~/lib/i18n/locales'

export const commandPaletteText: Dict<{
  title: string
  placeholder: string
  navigation: string
  actions: string
  empty: string
  hintNavigate: string
  hintOpen: string
  hintClose: string
  close: string
}> = {
  ar: {
    title: 'بحث سريع وانتقال',
    placeholder: 'ابحث عن شاشة أو إجراء…',
    navigation: 'التنقل',
    actions: 'إجراءات سريعة',
    empty: 'لا توجد نتائج مطابقة.',
    hintNavigate: 'للتنقل',
    hintOpen: 'للفتح',
    hintClose: 'للإغلاق',
    close: 'إغلاق',
  },
  en: {
    title: 'Quick search',
    placeholder: 'Search screens or actions…',
    navigation: 'Navigation',
    actions: 'Quick actions',
    empty: 'No matching results.',
    hintNavigate: 'Navigate',
    hintOpen: 'Open',
    hintClose: 'Close',
    close: 'Close',
  },
}
