import type { Dict } from '~/lib/i18n/locales'

export const archiveText: Dict<{
  title: string
  description: string
  year: string
  pickYear: string
  columns: { student: string; code: string; subject: string; term: string; mark: string }
  absent: string
  passed: string
  failed: string
  emptyTitle: string
  emptyBody: string
  noneYearTitle: string
  noneYearBody: string
  pickPrompt: string
  yearOption: (code: string, results: number) => string
}> = {
  ar: {
    title: 'الأرشيف',
    description: 'نتائج الأعوام الدراسية السابقة. تُنقل إليه تلقائيًا عندما يصبح عام آخر هو العام الحالي، ولا يُحذف منها شيء.',
    year: 'العام الدراسي',
    pickYear: 'اختر العام',
    columns: { student: 'الطالب', code: 'رقم الجلوس', subject: 'المادة', term: 'الترم', mark: 'الدرجة' },
    absent: 'غائب',
    passed: 'اجتاز',
    failed: 'لم يجتز',
    emptyTitle: 'لا توجد نتائج في هذا العام',
    emptyBody: 'لا يوجد ما يُعرض لهذا العام في الأرشيف.',
    noneYearTitle: 'الأرشيف فارغ',
    noneYearBody: 'لم تُؤرشف أي أعوام بعد. تظهر هنا نتائج الأعوام السابقة عندما يتغير العام الحالي.',
    pickPrompt: 'اختر العام لعرض نتائجه.',
    yearOption: (code, results) => `‎${code}‎ — ${results} نتيجة`,
  },
  en: {
    title: 'Archive',
    description: 'Results of earlier academic years. They move here automatically when another year becomes current, and nothing is deleted.',
    year: 'Academic year',
    pickYear: 'Pick a year',
    columns: { student: 'Student', code: 'Seat number', subject: 'Subject', term: 'Term', mark: 'Mark' },
    absent: 'Absent',
    passed: 'Passed',
    failed: 'Not passed',
    emptyTitle: 'No results in this year',
    emptyBody: 'There is nothing to show for this year in the archive.',
    noneYearTitle: 'The archive is empty',
    noneYearBody: 'No year has been archived yet. Earlier years appear here when the current year changes.',
    pickPrompt: 'Pick a year to see its results.',
    yearOption: (code, results) => `‎${code}‎ — ${results} results`,
  },
}
