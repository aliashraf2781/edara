import type { Dict } from '~/lib/i18n/locales'

type AuditText = {
  title: string
  description: string
  refresh: string
  filters: {
    school: string
    anySchool: string
    category: string
    anyCategory: string
    event: string
    anyEvent: string
    actor: string
    dates: string
    clear: string
    remove: string
  }
  columns: { time: string; person: string; action: string; school: string; subject: string }
  personType: { school: string; platform: string }
  platformWide: string
  emptyTitle: string
  emptyBody: string
  noResultsTitle: string
  noResultsBody: string
  detail: {
    close: string
    summary: string
    changes: string
    noChanges: string
    privateChange: string
    details: string
    noDetails: string
    technical: string
    ip: string
    userAgent: string
    unknown: string
    yes: string
    no: string
    oldValue: string
    newValue: string
    id: string
    subjectType: string
  }
  detailKeys: Record<string, string>
  detailValues: Record<string, string>
  fields: Record<string, string>
}

export const auditText: Dict<AuditText> = {
  ar: {
    title: 'سجل التدقيق',
    description: 'من فعل ماذا، ومتى، وفي أي مدرسة.',
    refresh: 'تحديث',
    filters: {
      school: 'المدرسة',
      anySchool: 'كل المدارس',
      category: 'الفئة',
      anyCategory: 'كل الفئات',
      event: 'الإجراء',
      anyEvent: 'كل الإجراءات',
      actor: 'ابحث باسم الشخص',
      dates: 'الفترة',
      clear: 'مسح الفلاتر',
      remove: 'إزالة الفلتر',
    },
    columns: { time: 'الوقت', person: 'الشخص', action: 'الإجراء', school: 'المدرسة', subject: 'المعني' },
    personType: { school: 'مدرسة', platform: 'المنصة' },
    platformWide: 'على مستوى المنصة',
    emptyTitle: 'لا توجد سجلات بعد',
    emptyBody: 'تظهر هنا الإجراءات المسجّلة منذ تفعيل السجل.',
    noResultsTitle: 'لا توجد سجلات مطابقة',
    noResultsBody: 'غيّر الفلاتر أو وسّع الفترة.',
    detail: {
      close: 'إغلاق',
      summary: 'ملخص',
      changes: 'التغييرات',
      noChanges: 'لا توجد تغييرات مسجّلة.',
      privateChange: 'تم التغيير',
      details: 'تفاصيل',
      noDetails: 'لا توجد تفاصيل إضافية.',
      technical: 'بيانات تقنية',
      ip: 'عنوان IP',
      userAgent: 'المتصفح',
      unknown: 'غير معروف',
      yes: 'نعم',
      no: 'لا',
      oldValue: 'قبل',
      newValue: 'بعد',
      id: 'رقم السجل',
      subjectType: 'نوع المعني',
    },
    detailKeys: {
      status: 'الحالة',
      imported_rows: 'صفوف مستوردة',
      invalid_rows: 'صفوف غير صالحة',
      studentsCreated: 'طلاب جدد',
      removedResults: 'نتائج محذوفة',
      removedStudents: 'طلاب محذوفون',
      rolledBackResults: 'نتائج مُسترجَعة',
      code: 'الرمز',
      archivedResults: 'نتائج مؤرشفة',
      restoredResults: 'نتائج مُستعادة',
      reason: 'السبب',
      roles: 'الأدوار',
    },
    detailValues: { completed: 'اكتمل', failed: 'فشل' },
    fields: {
      name: 'الاسم',
      email: 'البريد الإلكتروني',
      status: 'الحالة',
      code: 'الرمز',
      guardian_phone: 'هاتف ولي الأمر',
      guardian_name: 'اسم ولي الأمر',
      phone: 'الهاتف',
      national_id: 'الرقم القومي',
      birth_date: 'تاريخ الميلاد',
      address: 'العنوان',
    },
  },
  en: {
    title: 'Audit log',
    description: 'Who did what, when, and in which school.',
    refresh: 'Refresh',
    filters: {
      school: 'School',
      anySchool: 'All schools',
      category: 'Category',
      anyCategory: 'All categories',
      event: 'Action',
      anyEvent: 'All actions',
      actor: 'Search by person name',
      dates: 'Period',
      clear: 'Clear filters',
      remove: 'Remove filter',
    },
    columns: { time: 'Time', person: 'Person', action: 'Action', school: 'School', subject: 'Subject' },
    personType: { school: 'School', platform: 'Platform' },
    platformWide: 'Platform-wide',
    emptyTitle: 'No entries yet',
    emptyBody: 'Actions recorded since the log went live appear here.',
    noResultsTitle: 'No matching entries',
    noResultsBody: 'Change the filters or widen the period.',
    detail: {
      close: 'Close',
      summary: 'Summary',
      changes: 'Changes',
      noChanges: 'No changes were recorded.',
      privateChange: 'Changed',
      details: 'Details',
      noDetails: 'No extra details.',
      technical: 'Technical data',
      ip: 'IP address',
      userAgent: 'Browser',
      unknown: 'Unknown',
      yes: 'Yes',
      no: 'No',
      oldValue: 'Before',
      newValue: 'After',
      id: 'Entry ID',
      subjectType: 'Subject type',
    },
    detailKeys: {
      status: 'Status',
      imported_rows: 'Rows imported',
      invalid_rows: 'Invalid rows',
      studentsCreated: 'Students created',
      removedResults: 'Results removed',
      removedStudents: 'Students removed',
      rolledBackResults: 'Results rolled back',
      code: 'Code',
      archivedResults: 'Results archived',
      restoredResults: 'Results restored',
      reason: 'Reason',
      roles: 'Roles',
    },
    detailValues: { completed: 'Completed', failed: 'Failed' },
    fields: {
      name: 'Name',
      email: 'Email',
      status: 'Status',
      code: 'Code',
      guardian_phone: 'Guardian phone',
      guardian_name: 'Guardian name',
      phone: 'Phone',
      national_id: 'National ID',
      birth_date: 'Birth date',
      address: 'Address',
    },
  },
}
