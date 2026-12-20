import type { Dict } from '~/lib/i18n/locales'

export const importsUploadText: Dict<{
  title: string
  description: string
  uploadTitle: string
  uploadHint: string
  detectionFailed: string
  termHint: string
  allTermsLabel: string
  allTermsHint: string
  importBusy: string
  uploadSummary: (file: string, term: string, year: string | null) => string
  currentYear: (year: string) => string
  termChecking: string
  termMatch: string
  termUnverified: string
  termMismatch: (detected: string) => string
  termSwitch: (name: string) => string
  termKeep: string
  termUnclear: string
  termNoOptions: string
  termLoadFailed: string
  yearDetectionFailed: string
  file: string
  fileHint: string
  dropPrompt: string
  chooseFile: string
  clearFile: string
  upload: string
  uploading: string
  noFile: string
  alreadyUploaded: string
  view: string
}> = {
  ar: {
    title: 'رفع النتائج',
    description: 'اختر الترم ثم ارفع ملف النتائج — السنة والصف تُقرآن من الملف نفسه.',
    uploadTitle: 'رفع النتائج',
    uploadHint: 'اختر الترم الذي تخصه النتائج، ثم اختر الملف (xlsx أو xls أو csv) وارفعه. لا حاجة لاختيار الصف مسبقًا.',
    detectionFailed: 'لم نتمكن من التعرف على الصف من هذا الملف — اختره يدويًا ثم أعد الرفع.',
    termHint: 'يُستخدم الترم الذي تختاره دائمًا، حتى لو بدا أن الملف يخص ترمًا آخر.',
    allTermsLabel: 'نتيجة آخر العام',
    allTermsHint: 'لملفات نهاية العام. إن كان الملف يضم الفصلين جنبًا إلى جنب (الصف الأول والثاني) يُسجَّل الفصلان في رفعة واحدة. وإن كان فيه درجة نهائية واحدة لكل مادة (الصفوف من الثالث إلى السادس) تُسجَّل كنتيجة الترم الثاني. لا حاجة لاختيار الترم في الحالتين.',
    importBusy: 'هناك عملية رفع أخرى لهذه المدرسة ما زالت تعمل. انتظر دقيقة ثم حاول مرة أخرى — لم يُحفظ شيء من هذه المحاولة.',
    uploadSummary: (file, term, year) =>
      year ? `سيتم رفع «${file}» إلى ${term}، العام الدراسي ${year}.` : `سيتم رفع «${file}» إلى ${term}.`,
    currentYear: (year) => `العام الدراسي الحالي: ${year}`,
    termChecking: 'جارٍ التحقق من الترم في الملف…',
    termMatch: 'الملف يطابق الترم المختار.',
    termUnverified: 'تعذر التحقق من الترم من الملف — سيُستخدم الترم الذي اخترته.',
    termMismatch: (detected) => `الملف يبدو أنه يخص ${detected}، لكنك اخترت ترمًا آخر.`,
    termSwitch: (name) => `التبديل إلى ${name}`,
    termKeep: 'سيُستخدم الترم المختار إن تابعت الرفع.',
    termUnclear: 'الملف لا يوضح الترم. اختر الترم ثم أعد الرفع.',
    termNoOptions: 'لا توجد أي ترمات في المدرسة بعد. تواصل مع إدارة المنصة ثم أعد الرفع.',
    termLoadFailed: 'تعذر تحميل الترمات. يمكنك الرفع، وسنطلب منك اختيار الترم إن لم يتضح من الملف.',
    yearDetectionFailed: 'لم نتمكن من التعرف على العام الدراسي من هذا الملف — اختره يدويًا ثم أعد الرفع.',
    file: 'ملف النتائج',
    fileHint: 'xlsx أو xls أو csv، بحد أقصى ١٠ ميجابايت.',
    dropPrompt: 'اسحب الملف وأفلته هنا أو اختره من جهازك',
    chooseFile: 'اختيار ملف',
    clearFile: 'إزالة',
    upload: 'رفع النتائج',
    uploading: 'جارٍ رفع النتائج',
    noFile: 'اختر ملفًا أولًا.',
    alreadyUploaded: 'هذا الملف تم رفعه من قبل.',
    view: 'عرض',
  },
  en: {
    title: 'Upload results',
    description: 'Pick the term, then upload the results file — the year and grade are read from the file itself.',
    uploadTitle: 'Upload results',
    uploadHint: 'Choose the term the results belong to, then pick the file (xlsx, xls or csv) and upload it. No need to pick a grade first.',
    detectionFailed: "Couldn't detect the grade from this file — pick it manually, then upload again.",
    termHint: "The term you choose is always used, even if the file looks like it belongs to another term.",
    allTermsLabel: 'Year-end result',
    allTermsHint: 'For year-end files. A file with both terms side by side (grades 1-2) records both terms in one upload; a file with one final score per subject (grades 3-6) is recorded as the second term\'s result. No term needs picking either way.',
    importBusy: 'Another upload for this school is still running. Wait a minute and try again — nothing from this attempt was saved.',
    uploadSummary: (file, term, year) =>
      year ? `"${file}" will be uploaded to ${term}, academic year ${year}.` : `"${file}" will be uploaded to ${term}.`,
    currentYear: (year) => `Current academic year: ${year}`,
    termChecking: 'Checking the term in the file…',
    termMatch: 'The file matches the selected term.',
    termUnverified: "Couldn't verify the term from the file — the term you picked will be used.",
    termMismatch: (detected) => `The file looks like it is for ${detected}, but you picked a different term.`,
    termSwitch: (name) => `Switch to ${name}`,
    termKeep: 'The term you picked will be used if you upload anyway.',
    termUnclear: "The file doesn't say which term it is for. Pick the term, then upload again.",
    termNoOptions: 'This school has no terms yet. Contact the platform admin, then upload again.',
    termLoadFailed: "Couldn't load the terms. You can still upload, and you'll be asked for the term if the file doesn't make it clear.",
    yearDetectionFailed: "Couldn't detect the academic year from this file — pick it manually, then upload again.",
    file: 'Results file',
    fileHint: 'xlsx, xls or csv, 10 MB maximum.',
    dropPrompt: 'Drag and drop a file here, or choose from your device',
    chooseFile: 'Choose file',
    clearFile: 'Remove',
    upload: 'Upload results',
    uploading: 'Uploading results',
    noFile: 'Choose a file first.',
    alreadyUploaded: 'This file has already been uploaded.',
    view: 'View',
  },
}
