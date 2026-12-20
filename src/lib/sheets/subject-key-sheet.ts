import * as XLSX from 'xlsx'
import type { CurriculumSubject } from '~/lib/curriculum'

export function buildSubjectKeySheet(subjects: readonly CurriculumSubject[]) {
  const sheet = XLSX.utils.aoa_to_sheet([
    ['المادة', 'نوع التقييم', 'الدرجة النهائية', 'الدرجة الصغرى'],
    ...subjects.map((subject) => [
      subject.name,
      subject.grading_type === 'numeric' ? 'درجات' : 'اجتياز / لم يجتز',
      subject.max_score ?? '—',
      subject.pass_score ?? '—',
    ]),
  ])
  sheet['!cols'] = [{ wch: 28 }, { wch: 18 }, { wch: 14 }, { wch: 14 }]
  sheet['!views'] = [{ RTL: true }]
  return sheet
}
