import type { Dict } from '~/lib/i18n/locales'

export const controlsText: Dict<{
  searchOptions: string
  noMatches: string
  choose: string
  pickDate: string
  pickRange: string
  startDate: string
  endDate: string
  today: string
  clear: string
  prevMonth: string
  nextMonth: string
  month: string
  year: string
  showPassword: string
  hidePassword: string
  clearSearch: string
}> = {
  ar: {
    searchOptions: 'بحث في الخيارات…',
    noMatches: 'لا توجد نتائج مطابقة',
    choose: 'اختر…',
    pickDate: 'اختر التاريخ',
    pickRange: 'اختر الفترة الزمنية',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    today: 'اليوم',
    clear: 'مسح',
    prevMonth: 'الشهر السابق',
    nextMonth: 'الشهر التالي',
    month: 'الشهر',
    year: 'السنة',
    showPassword: 'إظهار كلمة المرور',
    hidePassword: 'إخفاء كلمة المرور',
    clearSearch: 'مسح البحث',
  },
  en: {
    searchOptions: 'Search options…',
    noMatches: 'No matching options',
    choose: 'Select…',
    pickDate: 'Select date',
    pickRange: 'Select date range',
    startDate: 'Start date',
    endDate: 'End date',
    today: 'Today',
    clear: 'Clear',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    month: 'Month',
    year: 'Year',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    clearSearch: 'Clear search',
  },
}
