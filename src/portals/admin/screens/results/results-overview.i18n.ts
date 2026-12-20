import type { Dict } from '~/lib/i18n/locales'

export const overviewText: Dict<{
  overview: {
    title: string
    searchLabel: string
    description: string
    emptyTitle: string
    emptyBody: string
    stats: {
      schools: string
      students: string
      results: string
      passRate: string
      average: string
    }
    columns: {
      school: string
      code: string
      students: string
      results: string
      passRate: string
      average: string
      actions: string
    }
    open: string
    charts: {
      topSchools: string
      passBreakdown: string
      passed: string
      other: string
    }
  }
  filters: {
    term: string
    allTerms: string
    grade: string
    allGrades: string
    classroom: string
    allClassrooms: string
    subject: string
    allSubjects: string
    search: string
    searchHint: string
    clear: string
  }
  tabs: { overview: string; results: string; students: string }
}> = {
  ar: {
    overview: {
      title: 'نتائج المدارس',
      searchLabel: 'ابحث بالاسم أو الكود',
      description: 'أرقام النتائج لكل مدرسة في المنصة، مرتبة بنسبة النجاح.',
      emptyTitle: 'لا توجد مدارس بعد',
      emptyBody: 'أنشئ مدرسة أولًا، ثم ارفع نتائجها لتظهر هنا.',
      stats: {
        schools: 'المدارس',
        students: 'الطلاب',
        results: 'الدرجات المسجّلة',
        passRate: 'نسبة النجاح',
        average: 'المتوسط العام',
      },
      columns: {
        school: 'المدرسة',
        code: 'الكود',
        students: 'الطلاب',
        results: 'الدرجات',
        passRate: 'نسبة النجاح',
        average: 'المتوسط',
        actions: 'إجراءات',
      },
      open: 'فتح النتائج',
      charts: {
        topSchools: 'مقارنة نسب النجاح بالمدارس',
        passBreakdown: 'توزيع النتائج على المنصة',
        passed: 'ناجح',
        other: 'أخرى / راسب',
      },
    },
    filters: {
      term: 'الترم',
      allTerms: 'كل الترمين',
      grade: 'الصف',
      allGrades: 'كل الصفوف',
      classroom: 'الفصل',
      allClassrooms: 'كل الفصول',
      subject: 'المادة',
      allSubjects: 'كل المواد',
      search: 'بحث',
      searchHint: 'اسم الطالب أو كوده',
      clear: 'مسح عوامل التصفية',
    },
    tabs: { overview: 'البيانات', results: 'النتائج', students: 'الطلاب' },
  },
  en: {
    overview: {
      title: 'School results',
      searchLabel: 'Search by name or code',
      description: 'Result figures for every school on the platform, ranked by pass rate.',
      emptyTitle: 'No schools yet',
      emptyBody: 'Create a school first, then upload its results to see them here.',
      stats: {
        schools: 'Schools',
        students: 'Students',
        results: 'Recorded marks',
        passRate: 'Pass rate',
        average: 'Overall average',
      },
      columns: {
        school: 'School',
        code: 'Code',
        students: 'Students',
        results: 'Marks',
        passRate: 'Pass rate',
        average: 'Average',
        actions: 'Actions',
      },
      open: 'Open results',
      charts: {
        topSchools: 'Pass rate across schools',
        passBreakdown: 'Platform outcome split',
        passed: 'Passed',
        other: 'Other / failed',
      },
    },
    filters: {
      term: 'Term',
      allTerms: 'Both terms',
      grade: 'Grade',
      allGrades: 'All grades',
      classroom: 'Classroom',
      allClassrooms: 'All classrooms',
      subject: 'Subject',
      allSubjects: 'All subjects',
      search: 'Search',
      searchHint: 'Student name or code',
      clear: 'Clear filters',
    },
    tabs: { overview: 'Overview', results: 'Results', students: 'Students' },
  },
}
