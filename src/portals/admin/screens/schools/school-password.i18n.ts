import type { Dict } from '~/lib/i18n/locales'

export const schoolPasswordText: Dict<{
  password: {
    loginEmail: string
    action: string
    title: string
    warning: string
    label: string
    confirm: string
    show: string
    hide: string
    save: string
    cancel: string
    changed: string
    doneBody: string
    copy: string
    copied: string
    copyFailed: string
    close: string
    emailMismatch: string
    contactEmailWarning: string
  }
  provision: {
    bannerTitle: string
    bannerBody: string
    retryTitle: string
    retryBody: string
    action: string
    running: string
    runningBody: string
    doneTitle: string
    doneBody: string
    passwordTitle: string
    passwordBody: string
    passwordWarning: string
    email: string
    password: string
    copy: string
    copied: string
    copyFailed: string
    acknowledge: string
    closeWarning: string
    alreadyProvisioned: string
  }
}> = {
  ar: {
    password: {
      loginEmail: 'بريد تسجيل الدخول',
      action: 'تغيير كلمة المرور',
      title: 'تغيير كلمة مرور المدرسة',
      warning: 'ستُسجَّل المدرسة خروجها من كل الأجهزة، ولن تعمل كلمة المرور القديمة.',
      label: 'كلمة المرور الجديدة',
      confirm: 'تأكيد كلمة المرور',
      show: 'إظهار',
      hide: 'إخفاء',
      save: 'حفظ',
      cancel: 'إلغاء',
      changed: 'تم تغيير كلمة مرور حساب المدرسة.',
      doneBody: 'سلّم هذه البيانات للمدرسة. لا تُعرض كلمة المرور مرة أخرى.',
      copy: 'نسخ',
      copied: 'تم النسخ',
      copyFailed: 'تعذّر النسخ. حدّد النص وانسخه يدويًا.',
      close: 'إغلاق',
      emailMismatch: 'كلمتا المرور غير متطابقتين',
      contactEmailWarning:
        'تغيير بريد جهة الاتصال لا يغيّر بريد تسجيل الدخول الفعلي للمدرسة.',
    },
    provision: {
      bannerTitle: 'هذه المدرسة لم تُجهَّز بعد',
      bannerBody: 'السجل موجود، لكن التجهيز لم يكتمل بعد ولا يمكن لطاقمها تسجيل الدخول.',
      retryTitle: 'فشل التجهيز',
      retryBody: 'يمكنك إعادة المحاولة — التجهيز آمن التكرار على الخادم.',
      action: 'تجهيز هذه المدرسة',
      running: 'جارٍ التجهيز',
      runningBody: 'يستغرق هذا بضع ثوانٍ. لا تغلق هذه الصفحة.',
      doneTitle: 'تم التجهيز',
      doneBody: 'المدرسة جاهزة وحساب المدير العام أُنشئ.',
      passwordTitle: 'كلمة مرور المدير العام — تُعرض مرة واحدة',
      passwordBody: 'سلّم هذه البيانات لمسؤول المدرسة بطريقة آمنة، واطلب تغيير كلمة المرور عند أول دخول.',
      passwordWarning: 'لن تُعرض كلمة المرور هذه مرة أخرى أبدًا. انسخها الآن.',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور المؤقتة',
      copy: 'نسخ كلمة المرور',
      copied: 'تم النسخ',
      copyFailed: 'تعذّر النسخ. حدّد النص وانسخه يدويًا.',
      acknowledge: 'نسختُها — إغلاق',
      closeWarning: 'بإغلاق هذه النافذة تفقد كلمة المرور نهائيًا.',
      alreadyProvisioned: 'هذه المدرسة مُجهَّزة بالفعل. لم تُنشأ كلمة مرور جديدة.',
    },
  },
  en: {
    password: {
      loginEmail: 'Login email',
      action: 'Change password',
      title: 'Change the school’s password',
      warning: 'The school will be logged out of every device, and the old password stops working.',
      label: 'New password',
      confirm: 'Confirm password',
      show: 'Show',
      hide: 'Hide',
      save: 'Save',
      cancel: 'Cancel',
      changed: 'School account password updated.',
      doneBody: 'Send these credentials to the school. The password is not shown again.',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Copying failed. Select the text and copy it manually.',
      close: 'Close',
      emailMismatch: 'The passwords do not match',
      contactEmailWarning:
        'Changing the contact email does not change the email the school actually logs in with.',
    },
    provision: {
      bannerTitle: 'This school is not provisioned yet',
      bannerBody:
        'The record exists, but setup is incomplete and its staff cannot log in.',
      retryTitle: 'Provisioning failed',
      retryBody: 'You can run it again — provisioning is idempotent server-side.',
      action: 'Provision this school',
      running: 'Provisioning',
      runningBody: 'This takes a few seconds. Do not close this page.',
      doneTitle: 'Provisioned',
      doneBody: 'The school is ready and its Super Admin account has been created.',
      passwordTitle: 'Super Admin password — shown once',
      passwordBody:
        'Send these credentials to the school securely, and tell them to change the password on first login.',
      passwordWarning: 'This password will never be shown again. Copy it now.',
      email: 'Email',
      password: 'Temporary password',
      copy: 'Copy password',
      copied: 'Copied',
      copyFailed: 'Copying failed. Select the text and copy it manually.',
      acknowledge: 'I have copied it — close',
      closeWarning: 'Closing this dialog loses the password permanently.',
      alreadyProvisioned: 'This school was already provisioned. No new password was generated.',
    },
  },
}
