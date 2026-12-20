import { toArabicDigits } from '../arabic-digits'
import { Blank } from './blank'
import type { ExtractIdentity } from './identity'

interface ExtractInfoProps {
  identity: ExtractIdentity
  round: string
}

export function ExtractInfo({ identity, round }: ExtractInfoProps) {
  return (
    <div className="info-lines">
      <p>
        بالكشف في سجلات القيد بمدرسة&nbsp;:
        <span className="blank filled b-xl">{identity.schoolName}</span> في العام الدراسي{' '}
        <span className="date-run" dir="ltr">
          <span>م</span>
          <span className="blank filled b-md">{identity.yearTo}</span>
          <span>/</span>
          <span className="blank filled b-md">{identity.yearFrom}</span>
        </span>
        <br />
        <span className="student-name">
          وجد اسم الطالب&nbsp;:
          <span className="blank filled b-fit">{identity.fullName}</span>
        </span>{' '}
        منقول من الصف
        <Blank className="b-md b-ord" value={identity.ordinal} />
        {identity.stageName ? <> {identity.stageName}</> : null}
        {identity.track ? <> ({identity.track})</> : null}{' '}
        الى الصف
        <Blank className="b-md b-ord" value={identity.nextOrdinal} />
        {identity.nextStageName ? <> {identity.nextStageName}</> : null}
        <br />
        تحت اشراف المديرية برقم جلوس
        <Blank className="b-lg" value={toArabicDigits(identity.seatNo)} /> الدور
        <Blank className="b-md" value={round} />
      </p>
    </div>
  )
}
