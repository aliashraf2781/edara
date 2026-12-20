import type { Dict } from '~/lib/i18n/locales'

export const schoolFormBaseText: Dict<{
  createTitle: string
  createDescription: string
  fields: {
    name: string
    contactEmail: string
    contactEmailHint: string
    contactPhone: string
    governorate: string
    address: string
    adminEmail: string
    adminEmailHint: string
    adminPassword: string
    adminPasswordConfirmation: string
  }
  created: string
  saved: string
  submitCreate: string
  loginEmail: {
    title: string
    body: string
    warning: string
    email: string
    typedEmail: string
    eitherWorks: string
    password: string
    passwordNote: string
    openPortal: string
    copy: string
    copied: string
    copyFailed: string
    acknowledge: string
  }
  tabs: { overview: string; officers: string; danger: string }
  readOnly: string
}> = {
  ar: {
    createTitle: 'مدرسة جديدة',
    createDescription:
      'يُنشئ هذا الطلب سجل المدرسة ويفعّلها — كل ذلك في خطوة واحدة. المدرسة جاهزة للاستخدام فور الحفظ.',
    fields: {
      name: 'اسم المدرسة',
      contactEmail: 'بريد جهة الاتصال',
      contactPhone: 'هاتف جهة الاتصال',
      contactEmailHint: 'يمكن ضبطه لاحقًا من هذه الصفحة.',
      governorate: 'المحافظة',
      address: 'العنوان',
      adminEmail: 'بريد المدير العام',
      adminEmailHint: 'يصبح هذا البريد حساب تسجيل الدخول لمدير المدرسة العام.',
      adminPassword: 'كلمة مرور المدير العام',
      adminPasswordConfirmation: 'تأكيد كلمة المرور',
    },
    created: 'تم إنشاء المدرسة وتفعيلها.',
    saved: 'تم حفظ التغييرات.',
    submitCreate: 'إنشاء المدرسة',
    loginEmail: {
      title: 'بريد تسجيل دخول المدير العام',
      body:
        'يضيف الخادم كود المدرسة إلى البريد الذي أدخلته، فيصبح بريد الدخول المركّب مختلفًا عمّا كتبته. هذه هي المرة الوحيدة التي يُعرض فيها — سلّمه للمدير العام.',
      warning: 'لن يُعرض البريد المركّب مرة أخرى. انسخه الآن.',
      email: 'بريد الدخول المركّب',
      typedEmail: 'البريد الذي أدخلته',
      eitherWorks: 'بوابة المدرسة تقبل أيًا من البريدين لتسجيل الدخول ورفع البيانات.',
      password: 'كلمة المرور',
      passwordNote: 'هي كلمة المرور التي اخترتها الآن — لم تُنشأ كلمة مرور أخرى.',
      openPortal: 'فتح بوابة المدرسة',
      copy: 'نسخ',
      copied: 'تم النسخ',
      copyFailed: 'تعذّر النسخ. حدّد النص وانسخه يدويًا.',
      acknowledge: 'نسختُه — إغلاق',
    },
    tabs: { overview: 'البيانات', officers: 'المسؤولون', danger: 'منطقة الخطر' },
    readOnly: 'للعرض فقط — حقول النظام.',
  },
  en: {
    createTitle: 'New school',
    createDescription:
      'This creates the school’s record and activates it — all in one step. It is ready to use as soon as you save.',
    fields: {
      name: 'School name',
      contactEmail: 'Contact email',
      contactEmailHint: 'Can be set later from this page.',
      contactPhone: 'Contact phone',
      governorate: 'Governorate',
      address: 'Address',
      adminEmail: 'Super Admin email',
      adminEmailHint: 'This address becomes the school’s Super Admin login.',
      adminPassword: 'Super Admin password',
      adminPasswordConfirmation: 'Confirm password',
    },
    created: 'School created and activated.',
    saved: 'Changes saved.',
    submitCreate: 'Create school',
    loginEmail: {
      title: 'Super Admin login email',
      body:
        'The server embeds the school’s code into the email you entered, so the composite login email differs from what you typed. This is the only time it is shown — hand it to the Super Admin.',
      warning: 'The composite email will not be shown again. Copy it now.',
      email: 'Composite login email',
      typedEmail: 'The email you typed',
      eitherWorks: 'The school portal accepts either address to sign in and upload data.',
      password: 'Password',
      passwordNote: 'It is the password you just chose — no other password was generated.',
      openPortal: 'Open the school portal',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Copying failed. Select the text and copy it manually.',
      acknowledge: 'I have copied it — close',
    },
    tabs: { overview: 'Overview', officers: 'Responsible officers', danger: 'Danger zone' },
    readOnly: 'Read-only — system fields.',
  },
}
