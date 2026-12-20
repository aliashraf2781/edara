import { PrintCrest } from '~/portals/admin/screens/print/print-crest'
import type { IssueDetails } from '../issue-details'
import { PrintedDate } from '../printed-date'
import { Blank } from './blank'
import type { ExtractIdentity } from './identity'

interface ExtractTopProps {
  identity: ExtractIdentity
  issue: IssueDetails
  international: boolean
}

export function ExtractTop({ identity, issue, international }: ExtractTopProps) {
  return (
    <>
      <div className="top-row">
        {/* `top-row` is forced LTR, so this crest sits on the left. */}
        <PrintCrest side="start" />
        <div className="date-field">
          التاريخ :{' '}
          <PrintedDate year={issue.issueYear} month={issue.issueMonth} day={issue.issueDay} />
        </div>
        <PrintCrest side="end" />
      </div>

      <div className="title-wrap">
        <div className={international && identity.track ? 'title-box compact' : 'title-box'}>
          <span>مستخرج رسمي بنتيجة الصف</span>
          <Blank value={identity.ordinal} />
          {identity.stageName ? <span>{identity.stageName}</span> : null}
          {identity.track ? <span>({identity.track})</span> : null}
          {international ? <span>تعليم دولي</span> : null}
        </div>
      </div>
    </>
  )
}
