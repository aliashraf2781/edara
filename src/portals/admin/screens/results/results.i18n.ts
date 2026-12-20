import { mergeDicts } from '~/lib/i18n/locales'
import { overviewText } from './results-overview.i18n'
import { schoolResultsText } from './results-school.i18n'
import { studentResultsText } from './results-student.i18n'
import { printResultsText } from './results-print.i18n'

export const resultsText = mergeDicts(overviewText, schoolResultsText, studentResultsText, printResultsText)
