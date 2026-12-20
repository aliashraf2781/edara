import type { PageMeta } from '~/lib/api/envelope'

interface CommonPagingText {
  previous: string
  next: string
  pageSummary: (page: number, pages: number, total: number) => string
}

/** Builds `Pagination` labels from a portal's `common` dictionary. */
export const paginationLabels = (common: CommonPagingText) => ({
  previous: common.previous,
  next: common.next,
  summary: (meta: PageMeta) => common.pageSummary(meta.current_page, meta.last_page, meta.total),
})
