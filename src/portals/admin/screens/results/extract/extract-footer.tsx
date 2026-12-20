import { toArabicDigits } from '../arabic-digits'
import type { IssueDetails } from '../issue-details'
import { EXAMS_DIRECTOR } from '~/portals/admin/screens/print/print-officials'
import { PrintedDate } from '../printed-date'
import { Blank } from './blank'

const CENTURY_PREFIX = '20'

interface ExtractFooterProps {
  issue: IssueDetails
}

export function ExtractFooter({ issue }: ExtractFooterProps) {
  const transferYear = issue.transferYear === '' ? '' : `${CENTURY_PREFIX}${issue.transferYear}`

  return (
    <>
      <div className="after-table">
        <p>
          وقد استخرج هذا البيان لتقديمه إلى&nbsp;:
          <Blank className="b-to" value={issue.submittedTo} /> بناء على طلب الطالب بعد سداد الرسم المقرر
          بالحوالة رقم&nbsp;:
          <Blank className="b-ref" value={toArabicDigits(issue.transferNumber)} />
          <br />
          بتاريخ&nbsp;:
          <PrintedDate year={transferYear} month={issue.transferMonth} day={issue.transferDay} era={false} />{' '}
          بمبلغ&nbsp;:
          <Blank className="b-md" value={toArabicDigits(issue.amount)} />
          <br />
          وعلى الجهة المقدم لها البيان التحقق من أن صاحب البيان هو نفس الشخص المدون أعلاه ولا يجوز تقديم
          البيان إلى جهة أخرى أو استخراج صورة منه لجهة المقدم لها .
        </p>
      </div>

      <div className="signatures">
        <div>المحرر</div>
        <div>مراجع</div>
        <div>
          <span>مدير إدارة شئون الطلبة والامتحانات</span>
          <span className="holder-name">{EXAMS_DIRECTOR}</span>
        </div>
      </div>
    </>
  )
}
