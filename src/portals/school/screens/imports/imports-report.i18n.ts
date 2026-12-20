import type { Dict } from '~/lib/i18n/locales'
import type { ImportErrorCode } from '~/portals/school/api/import-types'

export const importsReportText: Dict<{
  deleteUpload: string
  deleteTitle: string
  deleteBody: string
  deleteConfirm: string
  deleteKeeps: string
  deleted: (students: number, results: number) => string
  processingBanner: string
  stalledBanner: string
  failedBanner: string
  rolledBackBanner: string
  gradeLine: (grade: string, detected: boolean) => string
  statusProcessing: string
  statusStalled: string
  statusLabels: Record<string, string>
  successBanner: (students: number, marks: number) => string
  partialBanner: (valid: number, total: number, invalid: number) => string
  summaryTitle: string
  importedResultsHint: (count: number) => string
  studentsCreatedHint: (count: number) => string
  detectedFromSheet: (grade: string | null, term: string | null) => string
  stats: { total: string; valid: string; invalid: string; imported: string }
  errorsTitle: string
  errorColumns: { row: string; code: string; message: string; payload: string }
  showPayload: string
  hidePayload: string
  errorLabels: Record<ImportErrorCode, string>
  startOver: string
  historyTitle: string
  historyEmpty: string
  historyColumns: {
    file: string
    grade: string
    term: string
    students: string
    imported: string
    errors: string
    date: string
    status: string
    details: string
  }
}> = {
  ar: {
    deleteUpload: 'مسح',
    deleteTitle: 'مسح هذا الملف المرفوع؟',
    deleteBody: 'سيُمسح سجل الرفع والملف المخزَّن، وكذلك الطلاب الذين أضافهم هذا الملف ودرجاتهم. يمكنك رفعه من جديد بعد ذلك.',
    deleteConfirm: 'مسح الملف وبياناته',
    deleteKeeps: 'الهيكل الدراسي (الصفوف والمواد والفصول والأعوام) لا يتأثر، ولا يُمسح طلاب كانوا موجودين قبل الرفع. وإن كانت نتائج من هذا الملف قيد المراجعة أو معتمدة فلا يُمسح شيء.',
    deleted: (students, results) => `تم مسح الملف: ${students} طالب و${results} نتيجة.`,
    processingBanner: 'جارٍ معالجة الملف في الخلفية — قد يستغرق ذلك بضع لحظات لملفات النتائج الكبيرة.',
    stalledBanner: 'المعالجة تأخرت، تحقق لاحقاً أو أعد المحاولة.',
    failedBanner: 'فشلت معالجة الملف. راجع الأخطاء أدناه ثم أعد المحاولة.',
    rolledBackBanner: 'تم التراجع عن هذه العملية — لم تعد نتائجها مسجلة.',
    gradeLine: (grade, detected) => `الصف: ${grade} (${detected ? 'تم اكتشافه من الملف' : 'تم اختياره يدوياً'})`,
    statusProcessing: 'قيد المعالجة',
    statusStalled: 'تأخرت المعالجة',
    statusLabels: { completed: 'مكتملة', failed: 'فشلت', rolled_back: 'تم التراجع', previewing: 'معاينة' },
    successBanner: (students, marks) =>
      `تم رفع نتائج ${students} طالبًا، وتسجيل ${marks} درجة. لا توجد أخطاء.`,
    partialBanner: (valid, total, invalid) =>
      `تم رفع نتائج ${valid} من ${total} طالبًا. ${invalid} يحتاجون تصحيحًا أدناه.`,
    summaryTitle: 'نتيجة الرفع',
    importedResultsHint: (count) => `${count} درجة مادة فردية سُجِّلت ونُشرت.`,
    studentsCreatedHint: (count) =>
      count === 0
        ? ''
        : `تم إنشاء ${count} سجل طالب جديد من أكواد لم تكن موجودة في النظام — راجع بياناتهم لاحقًا.`,
    detectedFromSheet: (grade, term) => {
      const parts = [grade ? `الصف: ${grade}` : null, term ? `الترم: ${term}` : null].filter(Boolean)
      return `تم التعرف عليها من الملف — ${parts.join('، ')}`
    },
    stats: {
      total: 'إجمالي الطلاب',
      valid: 'طلاب بلا أخطاء',
      invalid: 'طلاب يحتاجون تصحيحًا',
      imported: 'درجات مسجَّلة',
    },
    errorsTitle: 'الصفوف التي تحتاج تصحيحًا',
    errorColumns: { row: 'رقم الصف', code: 'نوع الخطأ', message: 'التفاصيل', payload: 'بيانات الصف' },
    showPayload: 'عرض',
    hidePayload: 'إخفاء',
    errorLabels: {
      duplicate_row: 'صف مكرر داخل الملف',
      unknown_student: 'كود الطالب غير موجود',
      not_enrolled: 'الطالب غير مقيّد بهذا الصف',
      invalid_score: 'درجة غير صالحة',
      invalid_rating: 'تقدير غير معروف',
      processing_error: 'خطأ غير متوقع في هذا الصف',
      no_classroom_available: 'لا يوجد فصل لهذا الصف الدراسي لتسجيل الطالب فيه',
      student_in_other_grade: 'الطالب في صف آخر ونتائجه هناك قيد المراجعة أو معتمدة — لم يُنقل',
      result_locked: 'النتيجة تجاوزت مرحلة المسودة ولا يمكن تعديلها من الاستيراد',
      sheet_processing_failed: 'تعذّرت معالجة هذا الشيت',
      strict_import_rejected: 'لم يُحفظ الملف لأن فيه أخطاء (وضع الكل أو لا شيء)',
    },
    startOver: 'رفع ملف آخر',
    historyTitle: 'آخر عمليات الرفع',
    historyEmpty: 'لم تُرفع أي نتائج بعد.',
    historyColumns: {
      file: 'الملف',
      grade: 'الصف',
      term: 'الترم',
      students: 'الطلاب',
      imported: 'درجات مسجَّلة',
      errors: 'أخطاء',
      date: 'التاريخ',
      status: 'الحالة',
      details: 'التفاصيل',
    },
  },
  en: {
    deleteUpload: 'Delete',
    deleteTitle: 'Delete this uploaded file?',
    deleteBody: 'The upload record and the stored file are deleted, and so are the students this file added and their marks. You can upload it again afterwards.',
    deleteConfirm: 'Delete file and its data',
    deleteKeeps: 'The academic structure (grades, subjects, classrooms, years) is not touched, and students who existed before the upload stay. If any results from this file are under review or approved, nothing is deleted.',
    deleted: (students, results) => `File deleted: ${students} students and ${results} results.`,
    processingBanner: 'Processing the file in the background — this can take a few moments for larger result sheets.',
    stalledBanner: 'Processing is taking longer than expected — check back later or try again.',
    failedBanner: 'Processing this file failed. Review the errors below and try again.',
    rolledBackBanner: 'This import was rolled back — its results are no longer recorded.',
    gradeLine: (grade, detected) => `Grade: ${grade} (${detected ? 'detected from the file' : 'chosen manually'})`,
    statusProcessing: 'Processing',
    statusStalled: 'Delayed',
    statusLabels: { completed: 'Completed', failed: 'Failed', rolled_back: 'Rolled back', previewing: 'Previewing' },
    successBanner: (students, marks) =>
      `${students} students uploaded and ${marks} marks recorded, with no errors.`,
    partialBanner: (valid, total, invalid) =>
      `${valid} of ${total} students uploaded. ${invalid} need correcting below.`,
    summaryTitle: 'Upload result',
    importedResultsHint: (count) => `${count} individual subject marks were recorded and published.`,
    studentsCreatedHint: (count) =>
      count === 0
        ? ''
        : `${count} new student record${count === 1 ? '' : 's'} were created from codes not already in the system — review their details later.`,
    detectedFromSheet: (grade, term) => {
      const parts = [grade ? `Grade: ${grade}` : null, term ? `Term: ${term}` : null].filter(Boolean)
      return `Detected from the file — ${parts.join(', ')}`
    },
    stats: {
      total: 'Students in sheet',
      valid: 'Students with no errors',
      invalid: 'Students needing correction',
      imported: 'Marks recorded',
    },
    errorsTitle: 'Rows that need correction',
    errorColumns: { row: 'Row', code: 'Problem', message: 'Details', payload: 'Row data' },
    showPayload: 'Show',
    hidePayload: 'Hide',
    errorLabels: {
      duplicate_row: 'Duplicate row in this file',
      unknown_student: 'Student code not found',
      not_enrolled: 'Student is not enrolled in this grade',
      invalid_score: 'Score is not a usable mark',
      invalid_rating: 'Unrecognised pass/fail text',
      processing_error: 'Unexpected error on this row',
      no_classroom_available: 'No classroom exists for this grade to enroll the student into',
      student_in_other_grade: 'Student is in another grade and the results there are under review or approved — not moved',
      result_locked: 'This result is past draft and cannot be changed by an import',
      sheet_processing_failed: 'This sheet could not be processed',
      strict_import_rejected: 'Nothing was saved because the file has errors (all-or-nothing mode)',
    },
    startOver: 'Upload another file',
    historyTitle: 'Recent uploads',
    historyEmpty: 'Nothing has been uploaded yet.',
    historyColumns: {
      file: 'File',
      grade: 'Grade',
      term: 'Term',
      students: 'Students',
      imported: 'Marks recorded',
      errors: 'Errors',
      date: 'Date',
      status: 'Status',
      details: 'Details',
    },
  },
}
