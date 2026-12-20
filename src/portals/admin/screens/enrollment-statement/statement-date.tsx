import { toArabicDigits } from '../results/arabic-digits'
import { StatementFill } from './statement-fill'

interface StatementDateProps {
  day: string
  month: string
  year: string
}

/** One date as year / month / day, followed by «م». */
export function StatementDate({ day, month, year }: StatementDateProps) {
  return (
    <>
      <span className="run">
        <StatementFill className="year" value={toArabicDigits(year)} />/
        <StatementFill value={toArabicDigits(month)} />/
        <StatementFill value={toArabicDigits(day)} />
      </span>
      <span>م</span>
    </>
  )
}
