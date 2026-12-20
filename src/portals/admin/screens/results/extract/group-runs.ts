import type { StudentTermSubject, SubjectGroup } from '~/portals/admin/api/school-data-types'

/** The group headers printed across the top of the grade 4-6 form. */
export const GROUP_LABEL: Record<SubjectGroup, string> = {
  pass_fail: 'مواد نجاح ورسوب',
  formative: 'تقييم تكويني',
  attendance: 'مواد نجاح بنسبة حضور ٨٠٪',
  blank: '',
}

/** Run-length encodes the subjects into the form's column groups, straight off each subject's own print_group. */
export function groupRuns(subjects: readonly StudentTermSubject[]) {
  const runs: { group: SubjectGroup; span: number }[] = []
  for (const subject of subjects) {
    const group: SubjectGroup = subject.print_group ?? 'blank'
    const last = runs.at(-1)
    if (last && last.group === group) last.span += 1
    else runs.push({ group, span: 1 })
  }
  return runs
}
