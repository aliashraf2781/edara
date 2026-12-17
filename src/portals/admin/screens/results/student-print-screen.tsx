import { useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate, useParams } from 'react-router'
import { useTableParams } from '~/lib/hooks/use-table-params'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { ErrorState } from '~/ui/error-state'
import { Icon } from '~/ui/icon'
import { Select } from '~/ui/select'
import { Spinner } from '~/ui/spinner'
import { adminText } from '../../admin.i18n'
import { useAdminReference, useSchoolStudent } from '../../api/insights'
import type {
  ReferenceTerm,
  StudentDetail,
  StudentTermStats,
  StudentTermSubject,
  SubjectGroup,
} from '../../api/types'
import { RequireAdmin } from '../../layout/require-admin'
import { PrintWatermark, SeatWatermark } from '../print-watermark'
import { printPage } from '../print-page'
import { toArabicDigits } from './arabic-digits'
import { EXTRACT_CSS } from './extract-styles'
import {
  canIssueInternational,
  EXTRACT_KIND_PARAM,
  gradeLevelFromName,
  isNonFormativeSubject,
  parseExtractKind,
  pickInternationalSubjects,
  WITHIN_STAGE_ORDINAL,
} from './extract-kind'
import { EMPTY_ISSUE_DETAILS, type IssueDetails } from './issue-details'
import { IssueDetailsDialog } from './issue-details-dialog'
import { PrintedDate } from './printed-date'
import { resultsText } from './results.i18n'

const PARAMS = { term: '', [EXTRACT_KIND_PARAM]: '' } as const

/** The post holder whose name is printed under the last signature slot. */
const EXAMS_DIRECTOR = 'ابراهيم طلعت محمد'
/** Egyptian grades restart the ordinal at each stage: 1–6 ابتدائي · 7–9 اعدادي · 10–12 ثانوي. */
type GradeStage = {
  /** Word inside «الصف [ordinal] …», e.g. الثاني */
  ordinal: string
  /** Stage noun printed after the ordinal, e.g. الابتدائي */
  stage: string
}

function gradeAtLevel(level: number): GradeStage | undefined {
  if (level >= 1 && level <= 6) {
    return { ordinal: WITHIN_STAGE_ORDINAL[level]!, stage: 'الابتدائي' }
  }
  if (level >= 7 && level <= 9) {
    return { ordinal: WITHIN_STAGE_ORDINAL[level - 6]!, stage: 'الاعدادي' }
  }
  if (level >= 10 && level <= 12) {
    return { ordinal: WITHIN_STAGE_ORDINAL[level - 9]!, stage: 'الثانوي' }
  }
  return undefined
}

function termNumberOf(term: StudentTermStats, referenceTerms: readonly ReferenceTerm[]): number | undefined {
  const listed = referenceTerms.find((row) => row.id === term.term_id)?.term
  if (listed === 1 || listed === 2) return listed
  if (/ثان|second/i.test(term.term_name)) return 2
  if (/أول|اول|first/i.test(term.term_name)) return 1
  return undefined
}

/**
 * A dotted rule that carries a value when there is one, and stays empty to be
 * filled in by hand when there is not.
 */
function Blank({
  value,
  className = '',
  style,
}: {
  value?: string
  className?: string
  style?: React.CSSProperties
}) {
  const filled = value !== undefined && value !== ''
  return (
    <span className={`blank ${filled ? 'filled ' : ''}${className}`.trim()} style={style}>
      {filled ? value : null}
    </span>
  )
}

/** The group headers printed across the top of the grade 4-6 form, in printed order. */
const GROUP_LABEL: Record<SubjectGroup, string> = {
  pass_fail: 'مواد نجاح ورسوب',
  formative: 'تقييم تكويني',
  attendance: 'مواد نجاح بنسبة حضور ٨٠٪',
  blank: '',
}

type RatingBand =
  | 'exceeds_expectations'
  | 'meets_expectations'
  | 'sometimes_meets_expectations'
  | 'below_expectations'

/** Grades 1–2 primary: expectation phrases. */
const PRIMARY_LOWER_LABEL: Record<RatingBand, string> = {
  exceeds_expectations: 'يفوق التوقعات',
  meets_expectations: 'يلبي التوقعات',
  sometimes_meets_expectations: 'يلبي التوقعات احيانا',
  below_expectations: 'اقل من المتوقع',
}

/** Grades 3–6 primary: color words. */
const PRIMARY_UPPER_LABEL: Record<RatingBand, string> = {
  exceeds_expectations: 'ازرق',
  meets_expectations: 'اخضر',
  sometimes_meets_expectations: 'اصفر',
  below_expectations: 'احمر',
}

function bandFromScore(score: number, maxScore: number | null): RatingBand {
  const pct = maxScore !== null && maxScore > 0 ? (score / maxScore) * 100 : score
  if (pct >= 85) return 'exceeds_expectations'
  if (pct >= 65) return 'meets_expectations'
  if (pct >= 50) return 'sometimes_meets_expectations'
  return 'below_expectations'
}

function lookupRating(labels: Record<RatingBand, string>, rating: string): string {
  return rating in labels ? labels[rating as RatingBand] : rating
}

/** Run-length encodes the subjects into the form's column groups, straight off each subject's own print_group. */
function groupRuns(subjects: readonly StudentTermSubject[]) {
  const runs: { group: SubjectGroup; span: number }[] = []
  for (const subject of subjects) {
    const group: SubjectGroup = subject.print_group ?? 'blank'
    const last = runs.at(-1)
    if (last && last.group === group) last.span += 1
    else runs.push({ group, span: 1 })
  }
  return runs
}

/** `year-2025` → ٢٠٢٥ / ٢٠٢٦ as whole years (never `٢٠`+`٢٦`, which RTL paints as ٢٦٢٠). */
const academicYears = (academicYearId: string | undefined) => {
  const start = Number(academicYearId?.match(/(\d{4})/)?.[1] ?? NaN)
  if (!Number.isFinite(start)) return null
  return { from: toArabicDigits(start), to: toArabicDigits(start + 1) }
}

export function StudentPrintScreen() {
  return (
    <RequireAdmin>
      <StudentExtract />
    </RequireAdmin>
  )
}

function StudentExtract() {
  const text = useDict(resultsText)
  const shell = useDict(adminText)
  const navigate = useNavigate()
  const params = useParams()
  const code = params.code ?? ''
  const id = params.id ?? ''
  const { values, setValue } = useTableParams(PARAMS)

  const reference = useAdminReference(code)
  const detail = useSchoolStudent(code, id)

  const [askingDetails, setAskingDetails] = useState(false)
  const [issue, setIssue] = useState<IssueDetails>(EMPTY_ISSUE_DETAILS)

  if (detail.isPending || reference.isPending) {
    return (
      <div className="flex items-center gap-3 p-8 text-muted">
        <Spinner className="text-accent" label={text.print.loading} />
        <p className="text-small">{text.print.loading}</p>
      </div>
    )
  }

  if (detail.isError) {
    return (
      <div className="mx-auto max-w-2xl p-8">
        <ErrorState error={detail.error} onRetry={() => void detail.refetch()} labels={shell.error} />
      </div>
    )
  }

  const data = detail.data
  // The year-end result (the second term) is the default; the first only when it is the only one.
  const term =
    data.terms.find((row) => row.term_id === values.term) ??
    data.terms.find((row) => termNumberOf(row, reference.data?.terms ?? []) === 2) ??
    data.terms[0]
  const classroom = reference.data?.classrooms.find((room) => room.id === data.student.classroom_id)
  const grade = reference.data?.grades.find((row) => row.id === data.student.grade_id)
  const gradeLevel = grade?.level ?? gradeLevelFromName(data.grade_name)
  const termNumber = term ? termNumberOf(term, reference.data?.terms ?? []) : undefined
  const yearStart = Number(classroom?.academic_year_id?.match(/(\d{4})/)?.[1] ?? NaN)
  // A stale `?kind=international` on a grade the form does not exist for
  // (7+) quietly falls back to the standard extract.
  const internationalAllowed = canIssueInternational(gradeLevel)
  const international = internationalAllowed && parseExtractKind(values.kind) === 'international'
  const currentGrade = gradeLevel !== undefined ? gradeAtLevel(gradeLevel) : undefined
  const nextGrade = gradeLevel !== undefined ? gradeAtLevel(gradeLevel + 1) : undefined
  const autoFilled = {
    gradeOrdinal: currentGrade?.ordinal ?? '',
    nextOrdinal: nextGrade?.ordinal ?? '',
    yearFrom: Number.isFinite(yearStart) ? String(yearStart) : '',
    yearTo: Number.isFinite(yearStart) ? String(yearStart + 1) : '',
    seatNo: data.student.seat_no,
    // The round (الدور) is the officer's choice in the issue dialog, never derived from the term.
    round: '',
  }

  return (
    <div className="extract-screen">
      <style>{EXTRACT_CSS}</style>

      <div className="extract-chrome flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-6 py-4">
        <div className="flex items-center gap-3">
          <Button onClick={() => navigate(`/admin/schools/${code}/students/${id}`)}>
            <Icon name="chevronStart" directional />
            {text.print.back}
          </Button>
          <Select
            aria-label={text.print.term}
            className="min-w-44"
            value={term?.term_id ?? ''}
            onChange={(event) => setValue('term', event.target.value)}
            options={data.terms.map((row) => ({
              value: row.term_id,
              // The second term is where a year-end result is recorded, so it says so.
              label:
                termNumberOf(row, reference.data?.terms ?? []) === 2
                  ? `${row.term_name} — ${text.print.yearEnd}`
                  : row.term_name,
            }))}
          />
          {internationalAllowed ? (
            <Select
              aria-label={text.print.kind}
              className="min-w-44"
              value={international ? 'international' : 'standard'}
              onChange={(event) => setValue(EXTRACT_KIND_PARAM, event.target.value)}
              options={[
                { value: 'standard', label: text.print.kindStandard },
                { value: 'international', label: text.print.kindInternational },
              ]}
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={() => setAskingDetails(true)}>
            <Icon name="pencil" />
            {text.issue.fill}
          </Button>
          <Button
            variant="primary"
            onClick={printPage}
          >
            <Icon name="download" />
            {text.print.action}
          </Button>
        </div>
      </div>

      {askingDetails ? (
        <IssueDetailsDialog
          initial={issue}
          autoFilled={autoFilled}
          showPromotion={termNumber === 2}
          onClose={() => setAskingDetails(false)}
          onApply={(details) => {
            setIssue(details)
            setAskingDetails(false)
          }}
          onPrint={(details) => {
            // The values have to be on the page — and the dialog gone — before
            // the browser's print preview reads the DOM.
            flushSync(() => {
              setIssue(details)
              setAskingDetails(false)
            })
            printPage()
          }}
        />
      ) : null}

      {term ? (
        <ExtractPage
          data={data}
          term={term}
          gradeLevel={gradeLevel}
          international={international}
          academicYearId={classroom?.academic_year_id}
          issue={issue}
        />
      ) : null}
    </div>
  )
}

type ExtractPageProps = {
  data: StudentDetail
  term: StudentTermStats
  gradeLevel: number | undefined
  /** The international-education form: primary only, three subjects. */
  international: boolean
  academicYearId: string | undefined
  issue: IssueDetails
}

function ExtractPage({ data, term, gradeLevel, international, academicYearId, issue }: ExtractPageProps) {
  const text = useDict(resultsText)
  const { student, school } = data
  const current = gradeLevel !== undefined ? gradeAtLevel(gradeLevel) : undefined
  const next = gradeLevel !== undefined ? gradeAtLevel(gradeLevel + 1) : undefined
  const ordinal = current?.ordinal || issue.gradeOrdinal || undefined
  const nextOrdinal = next?.ordinal || issue.nextOrdinal || undefined
  // The international form only exists for primary, so the stage is fixed
  // even when the grade level could not be read off the record.
  const stageName = international ? 'الابتدائي' : current?.stage
  const nextStageName = next?.stage
  const roundLabel = issue.round
  const seatNo = issue.seatNo !== '' ? issue.seatNo : student.seat_no
  const fullName = [student.first_name, student.father_name, student.family_name]
    .filter((part) => part !== '')
    .join(' ')

  const subjects = term.subjects
  const numeric = subjects.filter((subject) => subject.grading_type === 'numeric')
  const years = academicYears(academicYearId)
  const yearFrom = issue.yearFrom !== '' ? toArabicDigits(issue.yearFrom) : (years?.from ?? '')
  const yearTo = issue.yearTo !== '' ? toArabicDigits(issue.yearTo) : (years?.to ?? '')
  // Grades 1-2 never carry a numeric mark at all — the printed form for
  // them is a single "تقديرات الطالب" row of ratings, not the four-row
  // numeric table the other grades use.
  const allQualitative = subjects.length > 0 && numeric.length === 0

  const isLowerPrimary = gradeLevel === 1 || gradeLevel === 2
  const isUpperPrimary = gradeLevel !== undefined && gradeLevel >= 3 && gradeLevel <= 6

  const isFormative = (subject: StudentTermSubject) => {
    if (isNonFormativeSubject(subject.subject_name)) return false
    if (subject.print_group === 'formative') return true
    return isUpperPrimary
  }

  const verdict = (subject: StudentTermSubject) => {
    if (subject.is_absent) return text.print.absentMark
    if (isFormative(subject)) {
      return subject.passed ? text.print.passed : text.print.failed
    }

    if (isUpperPrimary) {
      if (subject.score != null) {
        return PRIMARY_UPPER_LABEL[bandFromScore(subject.score, subject.max_score)]
      }
      if (subject.qualitative_rating) {
        return lookupRating(PRIMARY_UPPER_LABEL, subject.qualitative_rating)
      }
    }

    if (isLowerPrimary) {
      if (subject.qualitative_rating) {
        return lookupRating(PRIMARY_LOWER_LABEL, subject.qualitative_rating)
      }
      if (subject.score != null) {
        return PRIMARY_LOWER_LABEL[bandFromScore(subject.score, subject.max_score)]
      }
    }

    if (subject.qualitative_rating) {
      return lookupRating(PRIMARY_LOWER_LABEL, subject.qualitative_rating)
    }

    return subject.passed ? text.print.passed : text.print.failed
  }

  // International form: always exactly the three printed columns. A subject
  // the student has no record for stays an empty column to be filled by hand,
  // rather than shifting the others or dropping the column.
  const internationalColumns = pickInternationalSubjects(subjects, gradeLevel)
  // Ratings-only row when every recorded subject is qualitative; the numeric
  // table otherwise (and when nothing is recorded, so it can be hand-filled).
  // Grades 3–6 on the international form carry no minimum-mark row.
  const showMinRow = gradeLevel === undefined || gradeLevel <= 2
  const internationalRows = showMinRow ? 4 : 3
  const internationalNumericTable =
    !internationalColumns.some(({ subject }) => subject !== null) ||
    internationalColumns.some(({ subject }) => subject?.grading_type === 'numeric')

  return (
    <div className="extract" dir="rtl" lang="ar">
      <div className="page">
        <PrintWatermark />
        <SeatWatermark value={toArabicDigits(seatNo)} />
        {/* ===== Header ===== */}
        <div className="top-row">
          {/* `top-row` is forced LTR, so this crest sits on the left. */}
          <img className="crest crest-start" src="/topleft.png" alt="شعار إدارة شئون الطلبة والامتحانات" />
          <div className="date-field">
            التاريخ :{' '}
            <PrintedDate year={issue.issueYear} month={issue.issueMonth} day={issue.issueDay} />
          </div>
          <img className="crest crest-end" src="/topright.png" alt="محافظة الدقهلية — مديرية التربية والتعليم" />
        </div>

        {/* ===== Title box ===== */}
        <div className="title-wrap">
          <div className="title-box">
            <span>مستخرج رسمي بنتيجة الصف</span>
            <Blank value={ordinal} />
            {stageName ? <span>{stageName}</span> : null}
            {international ? <span>تعليم دولي</span> : null}
          </div>
        </div>

        {/* ===== Info lines ===== */}
        <div className="info-lines">
          <p>
            بالكشف في سجلات القيد بمدرسة&nbsp;:
            <span className="blank filled b-xl">{school.name}</span> في العام الدراسي{' '}
            <span className="date-run" dir="ltr">
              <span>م</span>
              <span className="blank filled b-md">{yearTo}</span>
              <span>/</span>
              <span className="blank filled b-md">{yearFrom}</span>
            </span>
            <br />
            <span className="student-name">
              وجد اسم الطالب&nbsp;:
              <span className="blank filled b-fit">{fullName}</span>
            </span>{' '}
            منقول من الصف
            <Blank className="b-md b-ord" value={ordinal} />
            {stageName ? <> {stageName}</> : null}
            {' '}الى الصف
            <Blank className="b-md b-ord" value={nextOrdinal} />
            {nextStageName ? <> {nextStageName}</> : null}
            <br />
            تحت اشراف المديرية برقم جلوس
            <Blank className="b-lg" value={toArabicDigits(seatNo)} /> الدور
            <Blank className="b-md" value={roundLabel} />
          </p>
        </div>

        {international ? (
          /* ===== International education: Arabic, social studies, religion ===== */
          internationalNumericTable ? (
            <table className="grades international">
              <thead>
                <tr>
                  <th className="label-col">المادة</th>
                  {internationalColumns.map(({ slot }) => (
                    <th key={slot.key}>{slot.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="num-row">
                  <td className="label-col">الدرجة النهائية</td>
                  {internationalColumns.map(({ slot, subject }) =>
                    subject?.grading_type === 'qualitative' ? (
                      <td key={slot.key} rowSpan={internationalRows} className="vertical-text">
                        <span>{verdict(subject)}</span>
                      </td>
                    ) : (
                      <td key={slot.key}>
                        {subject?.max_score != null ? toArabicDigits(subject.max_score) : null}
                      </td>
                    ),
                  )}
                </tr>
                {showMinRow ? (
                <tr className="num-row">
                  <td className="label-col">الدرجة الصغرى</td>
                  {internationalColumns.map(({ slot, subject }) =>
                    subject?.grading_type === 'qualitative' ? null : (
                      <td key={slot.key}>
                        {subject?.pass_score != null ? toArabicDigits(subject.pass_score) : null}
                      </td>
                    ),
                  )}
                </tr>
                ) : null}
                <tr className="fill-row">
                  <td className="label-col">درجة الطالب</td>
                  {internationalColumns.map(({ slot, subject }) =>
                    subject?.grading_type === 'qualitative' ? null : (
                      <td key={slot.key}>
                        {subject === null
                          ? null
                          : subject.is_absent
                            ? text.print.absentMark
                            : subject.score != null
                              ? toArabicDigits(subject.score)
                              : null}
                      </td>
                    ),
                  )}
                </tr>
                <tr className="fill-row">
                  <td className="label-col">التقييم</td>
                  {internationalColumns.map(({ slot, subject }) =>
                    subject?.grading_type === 'qualitative' ? null : (
                      <td key={slot.key}>
                        {subject === null || (subject.score == null && subject.qualitative_rating == null && !subject.is_absent)
                          ? null
                          : verdict(subject)}
                      </td>
                    ),
                  )}
                </tr>
              </tbody>
            </table>
          ) : (
            <table className="grades international">
              <thead>
                <tr>
                  <th className="label-col">المادة</th>
                  {internationalColumns.map(({ slot }) => (
                    <th key={slot.key}>{slot.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="fill-row">
                  <td className="label-col">تقديرات الطالب</td>
                  {internationalColumns.map(({ slot, subject }) => (
                    <td key={slot.key}>{subject ? verdict(subject) : null}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          )
        ) : allQualitative ? (
          /* ===== Grades 1-2: one row of ratings, no numeric section ===== */
          <table className="grades">
            <thead>
              <tr>
                <th className="label-col">المادة</th>
                {subjects.map((subject) => (
                  <th key={subject.subject_id}>{subject.subject_name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="fill-row">
                <td className="label-col">تقديرات الطالب</td>
                {subjects.map((subject) => (
                  <td key={subject.subject_id}>{verdict(subject)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        ) : (
          /* ===== Grades 3-6: full numeric + qualitative-verdict table ===== */
          <table className="grades">
            <thead>
              <tr className="summary-row">
                <td className="label-col" />
                {groupRuns(subjects).map((run, index) => (
                  <td
                    key={`${run.group}-${index}`}
                    colSpan={run.span}
                    className={run.group === 'blank' ? 'blank-cell' : undefined}
                  >
                    {GROUP_LABEL[run.group]}
                  </td>
                ))}
              </tr>
              <tr>
                <th className="label-col">المادة</th>
                {subjects.map((subject) => (
                  <th key={subject.subject_id}>{subject.subject_name}</th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr className="num-row">
                <td className="label-col">الدرجة النهائية</td>
                {subjects.map((subject) =>
                  subject.grading_type === 'numeric' ? (
                    <td key={subject.subject_id}>{toArabicDigits(subject.max_score)}</td>
                  ) : (
                    // The original spans one rotated «اجتياز» cell over all four
                    // rows; here it carries this student's own verdict instead.
                    <td key={subject.subject_id} rowSpan={4} className="vertical-text">
                      <span>{verdict(subject)}</span>
                    </td>
                  ),
                )}
              </tr>
              <tr className="num-row">
                <td className="label-col">الدرجة الصغرى</td>
                {numeric.map((subject) => (
                  <td key={subject.subject_id}>{toArabicDigits(subject.pass_score)}</td>
                ))}
              </tr>
              <tr className="fill-row">
                <td className="label-col">درجة الطالب</td>
                {numeric.map((subject) => (
                  <td key={subject.subject_id}>
                    {subject.is_absent ? text.print.absentMark : toArabicDigits(subject.score)}
                  </td>
                ))}
              </tr>
              <tr className="fill-row">
                <td className="label-col">التقييم</td>
                {numeric.map((subject) => (
                  <td key={subject.subject_id}>{verdict(subject)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        )}

        {/* ===== After-table text ===== */}
        <div className="after-table">
          <p>
            وقد استخرج هذا البيان لتقديمه إلى&nbsp;:
            <Blank className="b-to" value={issue.submittedTo} /> بناء على طلب الطالب بعد سداد الرسم المقرر
            بالحوالة رقم&nbsp;:
            <Blank className="b-ref" value={toArabicDigits(issue.transferNumber)} />
            <br />
            بتاريخ&nbsp;:
            <PrintedDate
              year={issue.transferYear === '' ? '' : `20${issue.transferYear}`}
              month={issue.transferMonth}
              day={issue.transferDay}
              era={false}
            />{' '}
            بمبلغ&nbsp;:
            <Blank className="b-md" value={toArabicDigits(issue.amount)} />
            <br />
            وعلى الجهة المقدم لها البيان التحقق
            من أن صاحب البيان هو نفس الشخص المدون أعلاه ولا يجوز تقديم البيان إلى جهة أخرى أو استخراج صورة منه
            لجهة المقدم لها .
          </p>
        </div>

        {/* ===== Signatures ===== */}
        <div className="signatures">
          <div>المحرر</div>
          <div>مراجع</div>
          <div>
            <span>مدير إدارة شئون الطلبة والامتحانات</span>
            <span className="holder-name">{EXAMS_DIRECTOR}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
