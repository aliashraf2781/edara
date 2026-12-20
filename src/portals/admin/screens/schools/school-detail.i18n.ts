import { mergeDicts } from '~/lib/i18n/locales'
import { schoolFormBaseText } from './school-base.i18n'
import { schoolPasswordText } from './school-password.i18n'
import { schoolOfficersText } from './school-officers.i18n'

export const schoolFormText = mergeDicts(schoolFormBaseText, schoolPasswordText, schoolOfficersText)
