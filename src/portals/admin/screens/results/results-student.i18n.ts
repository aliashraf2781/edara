import type { Dict } from '~/lib/i18n/locales'

export const studentResultsText: Dict<{
  student: {
    description: string
    identity: string
    code: string
    seat: string
    nationalId: string
    gender: string
    birthDate: string
    grade: string
    classroom: string
    school: string
    genders: { male: string; female: string }
    print: string
    printInternational: string
    enrollmentStatement: string
    subjectColumns: {
      subject: string
      mark: string
      finalMark: string
      minMark: string
      verdict: string
    }
    totals: {
      total: string
      outOf: string
      percent: string
      average: string
      subjectsPassed: string
    }
    verdict: string
    passed: string
    failed: string
    notUploaded: string
    noTerms: string
    noTermsBody: string
  }
  reportCard: {
    title: string
    rows: { max: string; pass: string; score: string; verdict: string }
    none: string
    absent: string
    pickTermPrompt: string
  }
}> = {
  ar: {
    student: {
      description: 'إحصائيات الطالب في الترمين، ومستخرج النتيجة الرسمي.',
      identity: 'بيانات الطالب',
      code: 'كود الطالب',
      seat: 'رقم الجلوس',
      nationalId: 'الرقم القومي',
      gender: 'النوع',
      birthDate: 'تاريخ الميلاد',
      grade: 'الصف',
      classroom: 'الفصل',
      school: 'المدرسة',
      genders: { male: 'ذكر', female: 'أنثى' },
      print: 'طباعة النتيجة',
      printInternational: 'طباعة نتيجة دولي',
      enrollmentStatement: 'استخراج بيان قيد',
      subjectColumns: {
        subject: 'المادة',
        mark: 'درجة الطالب',
        finalMark: 'الدرجة النهائية',
        minMark: 'الدرجة الصغرى',
        verdict: 'التقييم',
      },
      totals: {
        total: 'المجموع',
        outOf: 'من',
        percent: 'النسبة المئوية',
        average: 'المتوسط',
        subjectsPassed: 'المواد المجتازة',
      },
      verdict: 'النتيجة النهائية',
      passed: 'ناجح',
      failed: 'راسب',
      notUploaded: 'لم تُرفع',
      noTerms: 'لا توجد نتائج مسجّلة',
      noTermsBody: 'لم تُرفع درجات هذا الطالب بعد.',
    },
    reportCard: {
      title: 'كشف الدرجات',
      rows: {
        max: 'النهاية العظمى',
        pass: 'النهاية الصغرى',
        score: 'درجة الطالب',
        verdict: 'التقييم',
      },
      none: '—',
      absent: 'غ',
      pickTermPrompt: 'اختر الترم من أعلى الصفحة لعرض كشف الدرجات.',
    },
  },
  en: {
    student: {
      description: 'This student’s figures across both terms, and the official extract.',
      identity: 'Student record',
      code: 'Student code',
      seat: 'Seat number',
      nationalId: 'National ID',
      gender: 'Gender',
      birthDate: 'Date of birth',
      grade: 'Grade',
      classroom: 'Class',
      school: 'School',
      genders: { male: 'Male', female: 'Female' },
      print: 'Print the result',
      printInternational: 'Print international result',
      enrollmentStatement: 'Issue an enrollment statement',
      subjectColumns: {
        subject: 'Subject',
        mark: 'Student mark',
        finalMark: 'Final mark',
        minMark: 'Minimum mark',
        verdict: 'Verdict',
      },
      totals: {
        total: 'Total',
        outOf: 'Out of',
        percent: 'Percentage',
        average: 'Average',
        subjectsPassed: 'Subjects passed',
      },
      verdict: 'Overall verdict',
      passed: 'Passed',
      failed: 'Failed',
      notUploaded: 'Not uploaded',
      noTerms: 'No results recorded',
      noTermsBody: 'This student’s marks have not been uploaded yet.',
    },
    reportCard: {
      title: 'Report card',
      rows: {
        max: 'Full mark',
        pass: 'Pass mark',
        score: "Student's mark",
        verdict: 'Verdict',
      },
      none: '—',
      absent: 'Abs',
      pickTermPrompt: 'Choose a term above to see the report card.',
    },
  },
}
