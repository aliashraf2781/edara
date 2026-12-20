import type { Dict } from '~/lib/i18n/locales'

export const printResultsText: Dict<{
  print: {
    title: string
    term: string
    yearEnd: string
    kind: string
    kindStandard: string
    kindInternational: string
    action: string
    back: string
    loading: string
    absentMark: string
    passed: string
    failed: string
  }
  issue: {
    title: string
    description: string
    issueDate: string
    issueDateHint: string
    submittedTo: string
    submittedToPlaceholder: string
    transferNumber: string
    transferDate: string
    transferDateHint: string
    day: string
    month: string
    year: string
    amount: string
    grade: string
    nextGrade: string
    yearFrom: string
    yearTo: string
    seatNo: string
    round: string
    roundFirst: string
    roundSecond: string
    fill: string
    apply: string
    clear: string
    print: string
  }
}> = {
  ar: {
    print: {
      title: 'مستخرج رسمي بنتيجة الصف الابتدائي',
      term: 'الترم',
      yearEnd: 'نتيجة آخر العام',
      kind: 'نوع المستخرج',
      kindStandard: 'مستخرج نتيجة',
      kindInternational: 'مستخرج نتيجة دولي',
      action: 'طباعة',
      back: 'عودة إلى صفحة الطالب',
      loading: 'جارٍ تجهيز المستخرج',
      absentMark: 'غ',
      passed: 'اجتاز',
      failed: 'لم يجتز',
    },
    issue: {
      title: 'بيانات استخراج المستخرج',
      description:
        'املأ ما لا يُعبَّأ تلقائياً: التاريخ والجهة والحوالة، وأي خانة ناقصة على المستخرج. التوقيعات وتاريخ الختم تُترك بخط اليد.',
      issueDate: 'تاريخ المستخرج',
      issueDateHint: 'يوم / شهر / سنة كاملة — يظهر أعلى الصفحة.',
      submittedTo: 'وقد استخرج هذا البيان لتقديمه إلى',
      submittedToPlaceholder: 'الجهة المقدَّم إليها البيان',
      transferNumber: 'رقم الحوالة',
      transferDate: 'تاريخ الحوالة',
      transferDateHint: 'يوم / شهر / سنة (خانتان) — تُطبع كالسنة كاملة ٢٠xx.',
      day: 'يوم',
      month: 'شهر',
      year: 'سنة',
      amount: 'المبلغ',
      grade: 'الصف',
      nextGrade: 'منقول إلى الصف',
      yearFrom: 'العام الدراسي من',
      yearTo: 'إلى',
      seatNo: 'رقم الجلوس',
      round: 'الدور',
      roundFirst: 'الأول',
      roundSecond: 'الثاني',
      fill: 'تعبئة البيانات',
      apply: 'حفظ على المستخرج',
      clear: 'مسح الحقول',
      print: 'طباعة',
    },
  },
  en: {
    print: {
      title: 'Official primary-grade result extract',
      term: 'Term',
      yearEnd: 'Year-end result',
      kind: 'Extract type',
      kindStandard: 'Result extract',
      kindInternational: 'International result extract',
      action: 'Print',
      back: 'Back to the student',
      loading: 'Preparing the extract',
      absentMark: 'Abs',
      passed: 'اجتاز',
      failed: 'لم يجتز',
    },
    issue: {
      title: 'Extract issue details',
      description:
        'Fill what is not auto-filled: the date, destination, transfer, and any missing extract slot. Signatures and the stamp date stay for handwriting.',
      issueDate: 'Extract date',
      issueDateHint: 'Day / month / full year — printed at the top of the page.',
      submittedTo: 'Issued for submission to',
      submittedToPlaceholder: 'The body the extract is submitted to',
      transferNumber: 'Transfer number',
      transferDate: 'Transfer date',
      transferDateHint: 'Day / month / year (2 digits) — printed as the full 20xx year.',
      day: 'Day',
      month: 'Month',
      year: 'Year',
      amount: 'Amount',
      grade: 'Grade',
      nextGrade: 'Promoted to grade',
      yearFrom: 'Academic year from',
      yearTo: 'to',
      seatNo: 'Seat number',
      round: 'Round',
      roundFirst: 'First',
      roundSecond: 'Second',
      fill: 'Fill details',
      apply: 'Apply to extract',
      clear: 'Clear fields',
      print: 'Print',
    },
  },
}
