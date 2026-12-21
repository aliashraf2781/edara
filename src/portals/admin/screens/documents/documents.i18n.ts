import type { Dict } from '~/lib/i18n/locales'

export const documentsText: Dict<{
  title: string
  description: string
  stepStage: string
  changeStage: string
  allStages: string
  stageFilter: string
  stages: Record<'primary' | 'preparatory' | 'secondary', { name: string; hint: string }>
  term: string
  pickSchool: string
  stepSchool: string
  schoolSearch: string
  changeSchool: string
  stepStudent: string
  studentSearch: string
  changeStudent: string
  noSchoolsTitle: string
  noSchoolsBody: string
  noStudentsTitle: string
  noStudentsBody: string
  actions: {
    title: string
    resultExtract: string
    resultExtractHint: string
    internationalExtract: string
    internationalExtractHint: string
    enrollmentStatement: string
    enrollmentStatementHint: string
  }
}> = {
  ar: {
    title: 'المستندات',
    description: 'استخرج بيان قيد أو مستخرج نتيجة رسمي لأي طالب في أي مدرسة.',
    stepStage: 'الخطوة ١ — اختر المرحلة',
    changeStage: 'تغيير المرحلة',
    allStages: 'كل المراحل',
    stageFilter: 'المرحلة التعليمية',
    stages: {
      primary: { name: 'المرحلة الابتدائية', hint: 'من الصف الأول إلى السادس.' },
      preparatory: { name: 'المرحلة الإعدادية', hint: 'من الصف الأول إلى الثالث الإعدادي.' },
      secondary: { name: 'المرحلة الثانوية', hint: 'من الصف الأول إلى الثالث الثانوي.' },
    },
    term: 'الفصل الدراسي',
    pickSchool: 'اختيار',
    stepSchool: 'الخطوة ٢ — اختر المدرسة',
    schoolSearch: 'ابحث بكود المدرسة أو اسمها',
    changeSchool: 'تغيير المدرسة',
    stepStudent: 'الخطوة ٣ — اختر الطالب',
    studentSearch: 'ابحث بكود الطالب أو اسمه',
    changeStudent: 'تغيير الطالب',
    noSchoolsTitle: 'لا توجد مدارس رفعت نتائجها',
    noSchoolsBody: 'لم ترفع أي مدرسة نتائج هذه المرحلة في هذا الفصل بعد، أو لا يطابق بحثك أي مدرسة.',
    noStudentsTitle: 'لا يوجد طلاب مطابقون',
    noStudentsBody: 'جرّب اسمًا أو كودًا آخر.',
    actions: {
      title: 'الخطوة ٤ — اختر المستند',
      resultExtract: 'مستخرج رسمي بالنتيجة',
      resultExtractHint: 'جدول الدرجات الكامل لصف الطالب وترمه.',
      internationalExtract: 'مستخرج رسمي بنتيجة دولي',
      internationalExtractHint: 'للابتدائي (١–٦) والإعدادي (١–٢) والثانوي (١–٢) — مواد الهوية القومية.',
      enrollmentStatement: 'بيان قيد',
      enrollmentStatementHint: 'إفادة قيد الطالب بالمدرسة، جاهزة للطباعة.',
    },
  },
  en: {
    title: 'Documents',
    description: 'Generate an enrollment statement or an official result extract for any student in any school.',
    stepStage: 'Step 1 — choose the stage',
    changeStage: 'Change stage',
    allStages: 'All stages',
    stageFilter: 'Educational stage',
    stages: {
      primary: { name: 'Primary stage', hint: 'Grades 1 to 6.' },
      preparatory: { name: 'Preparatory stage', hint: 'Grades 7 to 9.' },
      secondary: { name: 'Secondary stage', hint: 'Grades 10 to 12.' },
    },
    term: 'Term',
    pickSchool: 'Select',
    stepSchool: 'Step 2 — choose the school',
    schoolSearch: 'Search by school code or name',
    changeSchool: 'Change school',
    stepStudent: 'Step 3 — choose the student',
    studentSearch: 'Search by student code or name',
    changeStudent: 'Change student',
    noSchoolsTitle: 'No schools have uploaded results',
    noSchoolsBody: 'No school has uploaded results for this stage and term yet, or your search matches none.',
    noStudentsTitle: 'No matching students',
    noStudentsBody: 'Try a different name or code.',
    actions: {
      title: 'Step 4 — choose the document',
      resultExtract: 'Official result extract',
      resultExtractHint: "The student's full grade table for one term.",
      internationalExtract: 'Official international result extract',
      internationalExtractHint: 'Primary (1–6), preparatory (1–2), and secondary (1–2) — national identity subjects.',
      enrollmentStatement: 'Enrollment statement',
      enrollmentStatementHint: 'Confirms the student is enrolled at the school, ready to print.',
    },
  },
}
