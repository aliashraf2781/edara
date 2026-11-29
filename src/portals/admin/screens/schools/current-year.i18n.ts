import type { Dict } from '~/lib/i18n/locales'

export const currentYearText: Dict<{
  title: string
  description: string
  current: string
  schools: (inSync: number, total: number) => string
  notInSync: string
  pick: string
  apply: string
  readOnly: string
  confirmTitle: string
  confirmBody: (code: string, schools: number) => string
  confirmLabel: string
  cancel: string
  updated: (code: string, archived: number, failed: number) => string
  loadFailed: string
  yearsTitle: string
  yearsHint: string
  yearSchools: (schools: number, total: number) => string
  addYear: string
  invalidYear: string
  yearAdded: (code: string) => string
}> = {
  ar: {
    title: 'العام الدراسي الحالي',
    description: 'سنة واحدة لكل المدارس. تُستخدم في رفع النتائج وكشوف الطلاب، ولا تستطيع المدرسة تغييرها.',
    current: 'العام الحالي',
    schools: (inSync, total) => `${inSync} من ${total} مدرسة على هذا العام`,
    notInSync: 'بعض المدارس ليست على هذا العام — اضغط «تطبيق» لمزامنتها.',
    pick: 'اختر العام',
    apply: 'تطبيق على كل المدارس',
    readOnly: 'تغييره متاح لمدير المنصة فقط.',
    confirmTitle: 'تغيير العام الدراسي الحالي؟',
    confirmBody: (code, schools) =>
      `سيصبح العام ${code} هو العام الحالي في ${schools} مدرسة، وستُضاف السنة للمدارس التي لا تملكها. ستُنقل تلقائيًا نتائج كل الأعوام الأخرى في هذه المدارس إلى الأرشيف (لا يُحذف شيء، وتقرؤها كل مدرسة من «الأرشيف»)، وتعود نتائج هذا العام إن كانت مؤرشفة. قد يستغرق ذلك دقائق. رفع النتائج بعد ذلك يذهب إلى هذا العام ما لم يُذكر عام آخر في الملف.`,
    confirmLabel: 'تغيير العام',
    cancel: 'إلغاء',
    updated: (code, archived, failed) =>
      `تم تعيين العام الدراسي الحالي: ${code}. أُرشفت ${archived} نتيجة من الأعوام الأخرى.` +
      (failed > 0 ? ` تعذرت الأرشفة في ${failed} مدرسة — أعد التطبيق لها.` : ''),
    loadFailed: 'تعذر تحميل العام الدراسي الحالي.',
    yearsTitle: 'الأعوام الدراسية',
    yearsHint: 'تُضاف الأعوام من هنا فقط، وتظهر في كل المدارس (بترميها الأول والثاني). لا تستطيع المدرسة إضافة عام أو تعديله أو حذفه.',
    yearSchools: (schools, total) => `${schools}/${total} مدرسة`,
    addYear: 'إضافة عام دراسي',
    invalidYear: 'اكتب العام هكذا: 2027/2028 (سنتان متتاليتان).',
    yearAdded: (code) => `أُضيف العام ${code} لكل المدارس.`,
  },
  en: {
    title: 'Current academic year',
    description: 'One year for every school. Used for result uploads and student statements; a school cannot change it.',
    current: 'Current year',
    schools: (inSync, total) => `${inSync} of ${total} schools are on this year`,
    notInSync: 'Some schools are not on this year — press "Apply" to sync them.',
    pick: 'Pick a year',
    apply: 'Apply to all schools',
    readOnly: 'Only a platform admin can change it.',
    confirmTitle: 'Change the current academic year?',
    confirmBody: (code, schools) =>
      `${code} becomes the current year in ${schools} schools, and is added to schools that do not have it yet. The results of every other year in those schools move to the archive automatically (nothing is deleted; each school reads them under "Archive"), and this year's results come back if they were archived. This can take a few minutes. Result uploads after this go to this year unless the file names another.`,
    confirmLabel: 'Change year',
    cancel: 'Cancel',
    updated: (code, archived, failed) =>
      `Current academic year set to ${code}. ${archived} results of other years were archived.` +
      (failed > 0 ? ` Archiving failed in ${failed} school(s) — apply again for them.` : ''),
    loadFailed: 'Could not load the current academic year.',
    yearsTitle: 'Academic years',
    yearsHint: 'Years are added here only and appear in every school (with their first and second terms). A school cannot add, change or delete a year.',
    yearSchools: (schools, total) => `${schools}/${total} schools`,
    addYear: 'Add academic year',
    invalidYear: 'Write the year like 2027/2028 (two consecutive years).',
    yearAdded: (code) => `Academic year ${code} added to every school.`,
  },
}
