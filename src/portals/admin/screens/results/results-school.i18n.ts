import type { Dict } from '~/lib/i18n/locales'

export const schoolResultsText: Dict<{
  school: {
    resultsTitle: string
    resultsDescription: string
    studentsTitle: string
    studentsDescription: string
    backToSchool: string
    byGrade: string
    bySubject: string
    gradeColumns: {
      grade: string
      students: string
      results: string
      passed: string
      passRate: string
      average: string
    }
    subjectColumns: {
      subject: string
      type: string
      results: string
      passed: string
      passRate: string
      average: string
    }
    gradingType: { numeric: string; qualitative: string }
    resultColumns: {
      student: string
      code: string
      grade: string
      classroom: string
      subject: string
      mark: string
      verdict: string
    }
    studentColumns: {
      name: string
      code: string
      seat: string
      grade: string
      classroom: string
      actions: string
    }
    view: string
    emptyTitle: string
    emptyBody: string
    noResultsTitle: string
    noResultsBody: string
    charts: {
      gradePassRate: string
      subjectPassRate: string
    }
  }
}> = {
  ar: {
    school: {
      resultsTitle: 'نتائج المدرسة',
      resultsDescription: 'كل درجة مسجّلة في هذه المدرسة، مع أرقامها الإجمالية.',
      studentsTitle: 'طلاب المدرسة',
      studentsDescription: 'اختر طالبًا لعرض إحصائياته وطباعة نتيجته.',
      backToSchool: 'عودة إلى المدرسة',
      byGrade: 'حسب الصف',
      bySubject: 'حسب المادة',
      gradeColumns: {
        grade: 'الصف',
        students: 'الطلاب',
        results: 'الدرجات',
        passed: 'الناجحون',
        passRate: 'نسبة النجاح',
        average: 'المتوسط',
      },
      subjectColumns: {
        subject: 'المادة',
        type: 'نوع التقييم',
        results: 'الدرجات',
        passed: 'الناجحون',
        passRate: 'نسبة النجاح',
        average: 'المتوسط',
      },
      gradingType: { numeric: 'درجة رقمية', qualitative: 'اجتياز' },
      resultColumns: {
        student: 'الطالب',
        code: 'كود الطالب',
        grade: 'الصف',
        classroom: 'الفصل',
        subject: 'المادة',
        mark: 'الدرجة',
        verdict: 'التقييم',
      },
      studentColumns: {
        name: 'اسم الطالب',
        code: 'كود الطالب',
        seat: 'رقم الجلوس',
        grade: 'الصف',
        classroom: 'الفصل',
        actions: 'إجراءات',
      },
      view: 'عرض',
      emptyTitle: 'لا توجد بيانات بعد',
      emptyBody: 'لم ترفع هذه المدرسة أي نتائج حتى الآن.',
      noResultsTitle: 'لا توجد نتائج مطابقة',
      noResultsBody: 'جرّب تعديل عوامل التصفية أو كلمة البحث.',
      charts: {
        gradePassRate: 'نسبة النجاح حسب الصف',
        subjectPassRate: 'نسبة النجاح حسب المادة',
      },
    },
  },
  en: {
    school: {
      resultsTitle: 'School results',
      resultsDescription: 'Every mark recorded for this school, with its headline figures.',
      studentsTitle: 'School students',
      studentsDescription: 'Pick a student to read their statistics and print their result.',
      backToSchool: 'Back to the school',
      byGrade: 'By grade',
      bySubject: 'By subject',
      gradeColumns: {
        grade: 'Grade',
        students: 'Students',
        results: 'Marks',
        passed: 'Passed',
        passRate: 'Pass rate',
        average: 'Average',
      },
      subjectColumns: {
        subject: 'Subject',
        type: 'Grading',
        results: 'Marks',
        passed: 'Passed',
        passRate: 'Pass rate',
        average: 'Average',
      },
      gradingType: { numeric: 'Numeric', qualitative: 'Pass / fail' },
      resultColumns: {
        student: 'Student',
        code: 'Student code',
        grade: 'Grade',
        classroom: 'Class',
        subject: 'Subject',
        mark: 'Mark',
        verdict: 'Verdict',
      },
      studentColumns: {
        name: 'Student name',
        code: 'Student code',
        seat: 'Seat no.',
        grade: 'Grade',
        classroom: 'Class',
        actions: 'Actions',
      },
      view: 'View',
      emptyTitle: 'Nothing here yet',
      emptyBody: 'This school has not uploaded any results so far.',
      noResultsTitle: 'No matching results',
      noResultsBody: 'Try changing the filters or the search term.',
      charts: {
        gradePassRate: 'Pass rate by grade',
        subjectPassRate: 'Pass rate by subject',
      },
    },
  },
}
