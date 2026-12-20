import { PrintCrest } from '../print/print-crest'
import { EXAMS_DIRECTOR } from '../print/print-officials'
import { PrintWatermark } from '../print-watermark'
import { toArabicDigits } from '../results/arabic-digits'
import type { StatementDetails } from './statement-details'
import { StatementDate } from './statement-date'
import { StatementFill } from './statement-fill'

export function StatementSheet({ details }: { details: StatementDetails }) {
  return (
    <div className="statement" dir="rtl" lang="ar">
      <div className="sheet">
        <PrintWatermark />
        {/* `head` is forced LTR, so the seal sits on the left. */}
        <div className="head">
          <PrintCrest side="start" />
          <PrintCrest side="end" />
        </div>

        <div className="title">بيان قيد</div>

        <p className="line subtitle">
          <span>بيان قيد بالصف&nbsp;:</span>
          <StatementFill value={details.grade} />
        </p>

        <div className="date-pill line">
          <span>التاريخ&nbsp;:</span>
          <StatementDate day={details.issueDay} month={details.issueMonth} year={details.issueYear} />
        </div>

        <div className="body-lines">
          <p className="line">
            <span>بالكشف في سجلات القيد بمدرسة&nbsp;:</span>
            <StatementFill value={details.schoolName} />
          </p>

          <p className="line">
            <span>في العام الدراسي</span>
            <span className="run">
              <StatementFill className="year" value={toArabicDigits(details.yearTo)} />/
              <StatementFill className="year" value={toArabicDigits(details.yearFrom)} />
            </span>
            <span>م</span>
          </p>

          <p className="line">
            <span>وجد اسم الطالب&nbsp;:</span>
            <StatementFill value={details.studentName} />
          </p>

          <p className="line">
            <span>مقيد بالصف&nbsp;:</span>
            <StatementFill value={details.grade} />
          </p>

          <p className="line">
            <span>رقم القيد&nbsp;:</span>
            <StatementFill value={toArabicDigits(details.registrationNo)} />
          </p>

          <p className="line">
            <span>وقد استخرج هذا البيان بعد سداد الرسم المقرر بالحوالة رقم&nbsp;:</span>
            <StatementFill value={toArabicDigits(details.transferNumber)} />
          </p>

          <p className="line">
            <span>بمبلغ&nbsp;:</span>
            <StatementFill value={toArabicDigits(details.amount)} />
            <span>بتاريخ&nbsp;:</span>
            <StatementDate day={details.transferDay} month={details.transferMonth} year={details.transferYear} />
          </p>

          <p className="line">
            <span>وذلك لتقديمه إلى&nbsp;:</span>
            <StatementFill value={toArabicDigits(details.submittedTo)} />
          </p>
        </div>

        <div className="note">
          <span className="note-title">ملحوظة :</span>
          على الجهة المقدم لها البيان التحقق بالأدلة والقرائن التي يتقدم بها الطالب
          <br />
          بأنه نفس المبين بصدر هذا البيان ولا يستعمل لغير الجهة المطلوب لها
          <br />
          ولا لغير الغرض الذي طلب لأجله
        </div>

        <div className="signatures">
          <span>محرر</span>
          <span>مراجع</span>
          <div className="approval-officer">
            <span>مدير إدارة شئون الطلبة والامتحانات</span>
            <span className="holder-name">{EXAMS_DIRECTOR}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
