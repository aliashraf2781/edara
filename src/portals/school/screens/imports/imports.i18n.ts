import { mergeDicts } from '~/lib/i18n/locales'
import { importsUploadText } from './imports-upload.i18n'
import { importsReportText } from './imports-report.i18n'

export const importsText = mergeDicts(importsUploadText, importsReportText)
