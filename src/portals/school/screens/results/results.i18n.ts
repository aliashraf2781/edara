import type { Dict } from '~/lib/i18n/locales'
import { FAILED_LABEL, PASSED_LABEL } from '~/lib/qualitative'
import type { QualitativeRating, ResultStatus } from '~/portals/school/api/types'

export const resultsText: Dict<{
  title: string
  description: string
  newResult: string
  filters: {
    term: string
    grade: string
    classroom: string
    subject: string
    status: string
    anyStatus: string
    anyClassroom: string
    anySubject: string
  }
  columns: {
    student: string
    code: string
    subject: string
    mark: string
    score: string
    maxScore: string
    status: string
  }
  statuses: Record<ResultStatus, string>
  actions: Record<ResultStatus, string>
  ratings: Record<QualitativeRating, string>
  /** The two words a pass/fail subject may carry — the sheet's own vocabulary. */
  qualitative: { passed: string; failed: string }
  gradingTypeLabel: string
  gradingTypes: { numeric: string; qualitative: string }
  absent: string
  entryTitle: string
  entryDescription: string
  editTitle: string
  editDescription: string
  upsertNotice: string
  fields: {
    enrollment: string
    enrollmentHint: string
    subject: string
    score: string
    maxScore: string
    qualitativeRating: string
    isAbsent: string
  }
  saved: string
  emptyTitle: string
  emptyBody: string
  searchLabel: string
  pickTermPrompt: string
  pickStudentPrompt: string
  noStudentsTitle: string
  noStudentsBody: string
  reportCardTitle: string
  detailTitle: string
  timeline: string
  timelineEmpty: string
  reason: string
  reasonRequired: string
  transitioned: string
  by: string
  teacherNote: string
}> = {
  ar: {
    title: 'النتائج',
    description: 'مراجعة درجات الترم ومتابعتها عبر مراحل الاعتماد حتى النشر.',
    newResult: 'إدخال درجة',
    filters: {
      term: 'الترم',
      grade: 'الصف',
      classroom: 'الفصل',
      subject: 'المادة',
      status: 'الحالة',
      anyStatus: 'كل الحالات',
      anyClassroom: 'كل الفصول',
      anySubject: 'كل المواد',
    },
    columns: {
      student: 'الطالب',
      code: 'كود الطالب',
      subject: 'المادة',
      mark: 'النتيجة',
      score: 'الدرجة',
      maxScore: 'من',
      status: 'الحالة',
    },
    statuses: {
      draft: 'مسودة',
      submitted: 'مُرسلة',
      under_review: 'قيد المراجعة',
      approved: 'معتمدة',
      rejected: 'مرفوضة',
      published: 'منشورة',
    },
    actions: {
      draft: 'إعادة إلى مسودة',
      submitted: 'إرسال للمراجعة',
      under_review: 'بدء المراجعة',
      approved: 'اعتماد',
      rejected: 'رفض',
      published: 'نشر',
    },
    ratings: {
      exceeds_expectations: 'يفوق التوقعات',
      meets_expectations: 'يحقق التوقعات',
      sometimes_meets_expectations: 'يحقق التوقعات أحيانًا',
      below_expectations: 'أقل من التوقعات',
    },
    qualitative: { passed: PASSED_LABEL, failed: FAILED_LABEL },
    gradingTypeLabel: 'نوع التقييم',
    gradingTypes: { numeric: 'درجات', qualitative: 'اجتياز / لم يجتز' },
    absent: 'غائب',
    entryTitle: 'إدخال درجة',
    entryDescription: 'تُحفظ الدرجة كمسودة، ثم تمر بمراحل المراجعة.',
    editTitle: 'تصحيح الدرجة',
    editDescription: 'عدّل الدرجة أو المستوى ثم احفظ — سيحل محل القيمة الحالية.',
    upsertNotice: 'إدخال نفس الطالب والمادة والترم يعدّل المسودة الموجودة ولا يُنشئ سجلًا جديدًا.',
    fields: {
      enrollment: 'معرّف القيد الدراسي',
      enrollmentHint: 'من صفحة الطالب، تبويب القيود الدراسية.',
      subject: 'المادة',
      score: 'الدرجة',
      maxScore: 'الدرجة العظمى',
      qualitativeRating: 'المستوى',
      isAbsent: 'الطالب غائب',
    },
    saved: 'تم حفظ الدرجة كمسودة.',
    emptyTitle: 'لا نتائج',
    emptyBody: 'ارفع كشف النتائج من شاشة رفع النتائج، أو أدخل درجة يدويًا.',
    searchLabel: 'ابحث بكود الطالب أو الاسم',
    pickTermPrompt: 'اختر الترم لعرض كشف الدرجات.',
    pickStudentPrompt: 'اختر طالبًا من القائمة لعرض كشف درجاته.',
    noStudentsTitle: 'لا يوجد طلاب مطابقون',
    noStudentsBody: 'جرّب اسمًا أو كودًا آخر، أو غيّر الصف والفصل.',
    reportCardTitle: 'كشف الدرجات',
    detailTitle: 'تفاصيل النتيجة',
    timeline: 'سجل الحالات',
    timelineEmpty: 'لم تتغير حالة هذه النتيجة بعد.',
    reason: 'سبب الرفض',
    reasonRequired: 'اذكر سبب الرفض ليعرف المعلّم ما يصححه.',
    transitioned: 'تم تحديث حالة النتيجة.',
    by: 'بواسطة',
    teacherNote: 'الاعتماد والرفض والنشر من صلاحية الإدارة.',
  },
  en: {
    title: 'Results',
    description: 'Review a term’s marks and move them through approval until they are published.',
    newResult: 'Enter a mark',
    filters: {
      term: 'Term',
      grade: 'Grade',
      classroom: 'Classroom',
      subject: 'Subject',
      status: 'Status',
      anyStatus: 'Any status',
      anyClassroom: 'All classrooms',
      anySubject: 'All subjects',
    },
    columns: {
      student: 'Student',
      code: 'Student code',
      subject: 'Subject',
      mark: 'Result',
      score: 'Score',
      maxScore: 'Out of',
      status: 'Status',
    },
    statuses: {
      draft: 'Draft',
      submitted: 'Submitted',
      under_review: 'Under review',
      approved: 'Approved',
      rejected: 'Rejected',
      published: 'Published',
    },
    actions: {
      draft: 'Return to draft',
      submitted: 'Submit for review',
      under_review: 'Start review',
      approved: 'Approve',
      rejected: 'Reject',
      published: 'Publish',
    },
    ratings: {
      exceeds_expectations: 'Exceeds expectations',
      meets_expectations: 'Meets expectations',
      sometimes_meets_expectations: 'Sometimes meets expectations',
      below_expectations: 'Below expectations',
    },
    qualitative: { passed: 'Passed', failed: 'Not passed' },
    gradingTypeLabel: 'Grading',
    gradingTypes: { numeric: 'Marks', qualitative: 'Pass / fail' },
    absent: 'Absent',
    entryTitle: 'Enter a mark',
    entryDescription: 'The mark is saved as a draft, then moves through review.',
    editTitle: 'Fix this mark',
    editDescription: 'Edit the score or rating, then save — this replaces the current value.',
    upsertNotice:
      'Entering the same student, subject and term again edits the existing draft — it does not create a second record.',
    fields: {
      enrollment: 'Enrollment ID',
      enrollmentHint: 'From the student’s page, under enrollment history.',
      subject: 'Subject',
      score: 'Score',
      maxScore: 'Maximum score',
      qualitativeRating: 'Rating',
      isAbsent: 'Student was absent',
    },
    saved: 'Mark saved as a draft.',
    emptyTitle: 'No results',
    emptyBody: 'Upload a results sheet from the upload screen, or enter a mark by hand.',
    searchLabel: 'Search by student code or name',
    pickTermPrompt: 'Choose a term to see the report card.',
    pickStudentPrompt: 'Pick a student from the list to see their report card.',
    noStudentsTitle: 'No matching students',
    noStudentsBody: 'Try a different name or code, or change the grade and classroom.',
    reportCardTitle: 'Report card',
    detailTitle: 'Result details',
    timeline: 'Status history',
    timelineEmpty: 'This result has not changed status yet.',
    reason: 'Reason for rejection',
    reasonRequired: 'Say why it was rejected, so the teacher knows what to correct.',
    transitioned: 'Result status updated.',
    by: 'by',
    teacherNote: 'Approving, rejecting and publishing are admin actions.',
  },
}
