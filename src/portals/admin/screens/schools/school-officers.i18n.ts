import type { Dict } from '~/lib/i18n/locales'
import type { AdminRelationship } from '~/portals/admin/api/types'

export const schoolOfficersText: Dict<{
  officers: {
    title: string
    description: string
    add: string
    userId: string
    pickUser: string
    invalidUserId: string
    relationship: string
    isPrimary: string
    columnName: string
    columnEmail: string
    columnRelationship: string
    columnPrimary: string
    remove: string
    removeTitle: string
    removeConsequence: string
    empty: string
    emptyBody: string
    added: string
    removed: string
    yes: string
    no: string
    roles: Record<AdminRelationship, string>
  }
  danger: {
    title: string
    deleteTitle: string
    deleteBody: string
    deleteAction: string
    deleteConsequence: string
    deleted: string
  }
}> = {
  ar: {
    officers: {
      title: 'المسؤولون',
      description: 'مستخدمين المنصة المسؤولون عن متابعة هذه المدرسة.',
      add: 'إضافة مسؤول',
      userId: 'المستخدم',
      pickUser: 'اختر مستخدمًا',
      invalidUserId: 'أدخل رقم المستخدم (أرقام فقط)',
      relationship: 'الصفة',
      isPrimary: 'جهة الاتصال الأساسية',
      columnName: 'الاسم',
      columnEmail: 'البريد الإلكتروني',
      columnRelationship: 'الصفة',
      columnPrimary: 'أساسي',
      remove: 'إزالة',
      removeTitle: 'إزالة المسؤول',
      removeConsequence: 'لن يظهر هذا المستخدم كجهة اتصال لهذه المدرسة. لا يتأثر حسابه.',
      empty: 'لا يوجد مسؤولون',
      emptyBody: 'أضف مستخدمًا من المنصة ليكون جهة الاتصال لهذه المدرسة.',
      added: 'تمت إضافة المسؤول.',
      removed: 'تمت إزالة المسؤول.',
      yes: 'نعم',
      no: 'لا',
      roles: { owner: 'مالك', officer: 'مسؤول', reviewer: 'مراجع' },
    },
    danger: {
      title: 'منطقة الخطر',
      deleteTitle: 'حذف سجل المدرسة',
      deleteBody: 'يحذف السجل من المنصة حذفًا مبدئيًا. لن يتمكن طاقمها من تسجيل الدخول.',
      deleteAction: 'حذف السجل',
      deleteConsequence:
        'سيختفي سجل هذه المدرسة من المنصة ولن يتمكن طاقمها من تسجيل الدخول.',
      deleted: 'تم حذف سجل المدرسة.',
    },
  },
  en: {
    officers: {
      title: 'Responsible officers',
      description: 'Platform users accountable for this school.',
      add: 'Add officer',
      userId: 'User',
      pickUser: 'Select a user',
      invalidUserId: 'Enter the numeric user ID',
      relationship: 'Relationship',
      isPrimary: 'Primary contact',
      columnName: 'Name',
      columnEmail: 'Email',
      columnRelationship: 'Relationship',
      columnPrimary: 'Primary',
      remove: 'Remove',
      removeTitle: 'Remove this officer',
      removeConsequence:
        'This user stops being listed as a contact for this school. Their account is not affected.',
      empty: 'No officers assigned',
      emptyBody: 'Add a platform user as the contact for this school.',
      added: 'Officer added.',
      removed: 'Officer removed.',
      yes: 'Yes',
      no: 'No',
      roles: { owner: 'Owner', officer: 'Officer', reviewer: 'Reviewer' },
    },
    danger: {
      title: 'Danger zone',
      deleteTitle: 'Delete the school record',
      deleteBody:
        'Soft-deletes the registry record on the platform. Staff will be unable to log in.',
      deleteAction: 'Delete record',
      deleteConsequence:
        'This school disappears from the platform and its staff will be unable to log in.',
      deleted: 'School record deleted.',
    },
  },
}
