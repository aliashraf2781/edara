import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router";
import { formatPercent, formatScore } from "~/lib/format";
import { useTableParams } from "~/lib/hooks/use-table-params";
import { useDict } from "~/lib/i18n/use-dict";
import { Button } from "~/ui/button";
import { DataTable, type Column } from "~/ui/data-table";
import { EmptyState } from "~/ui/empty-state";
import { ErrorState } from "~/ui/error-state";
import { NoAccess } from "~/ui/no-access";
import { PageHeader } from "~/ui/page-header";
import { Pagination } from "~/ui/pagination";
import { SearchInput } from "~/ui/search-input";
import { Select } from "~/ui/select";
import { adminText } from "../../admin.i18n";
import { useSchoolInsights } from "../../api/insights";
import { PERMISSION } from "../../api/permissions";
import type { SchoolStats } from "../../api/types";
import { useAdminSession } from "../../auth/session-context";
import { resultsText } from "./results.i18n";
import { StatCards } from "./stat-cards";

const DEFAULTS = { term: "", search: "" } as const;
const PAGE_SIZE = 10;

/**
 * Cross-school overview has no single school's reference to pull terms from.
 * The insights endpoint matches terms by label, so these fixed names are enough.
 */
const PLATFORM_TERMS = [
  { value: "الترم الأول", label: "الترم الأول" },
  { value: "الترم الثاني", label: "الترم الثاني" },
] as const;

export function InsightsOverviewScreen() {
  const text = useDict(resultsText);
  const shell = useDict(adminText);
  const navigate = useNavigate();
  const { can } = useAdminSession();
  const { values, page, setValue, setPage } = useTableParams(DEFAULTS);

  const allowed = can(PERMISSION.viewTenants);

  useEffect(() => {
    if (values.term !== "") return;
    setValue("term", PLATFORM_TERMS[0].value);
  }, [values.term, setValue]);

  const insights = useSchoolInsights(values.term);

  const rows = useMemo(
    () => [...(insights.data ?? [])].sort((a, b) => b.passRate - a.passRate),
    [insights.data],
  );

  const query = values.search.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      query === ""
        ? rows
        : rows.filter(
            (row) =>
              row.name.toLowerCase().includes(query) ||
              row.code.toLowerCase().includes(query),
          ),
    [rows, query],
  );
  const lastPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, lastPage);
  const pageRows = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const totals = useMemo(() => {
    const students = rows.reduce((sum, row) => sum + row.students, 0);
    const results = rows.reduce((sum, row) => sum + row.results, 0);
    const passed = rows.reduce((sum, row) => sum + row.passed, 0);
    // Each school's average covers its own marks, so the platform figure is
    // weighted by how many marks each school contributed.
    const weighted = rows.reduce(
      (sum, row) => sum + row.average * row.results,
      0,
    );
    return {
      students,
      results,
      passed,
      average: results === 0 ? 0 : weighted / results,
    };
  }, [rows]);

  if (!allowed) {
    return (
      <NoAccess
        title={text.overview.title}
        description={shell.guard.noAccess}
      />
    );
  }

  const columns: readonly Column<SchoolStats>[] = [
    {
      key: "school",
      header: text.overview.columns.school,
      cell: (row) => row.name,
    },
    {
      key: "code",
      header: text.overview.columns.code,
      cell: (row) => (
        <span className="font-mono text-small" dir="ltr">
          {row.code}
        </span>
      ),
    },
    {
      key: "students",
      header: text.overview.columns.students,
      numeric: true,
      cell: (row) => row.students,
    },
    {
      key: "results",
      header: text.overview.columns.results,
      numeric: true,
      cell: (row) => row.results,
    },
    {
      key: "passRate",
      header: text.overview.columns.passRate,
      numeric: true,
      cell: (row) => formatPercent(row.passed, row.results),
    },
    {
      key: "average",
      header: text.overview.columns.average,
      numeric: true,
      cell: (row) => formatScore(row.average),
    },
    {
      key: "actions",
      header: text.overview.columns.actions,
      cell: (row) => (
        <div
          className="flex justify-end"
          onClick={(event) => event.stopPropagation()}
        >
          <Button
            variant="ghost"
            onClick={() => navigate(`/admin/schools/${row.code}/results`)}
          >
            {text.overview.open}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={text.overview.title}
        description={text.overview.description}
        actions={
          <Select
            aria-label={text.filters.term}
            className="min-w-48"
            options={[...PLATFORM_TERMS]}
            placeholder={text.filters.allTerms}
            value={values.term}
            onChange={(event) => setValue("term", event.target.value)}
          />
        }
      />

      <StatCards
        items={[
          { label: text.overview.stats.schools, value: String(rows.length) },
          {
            label: text.overview.stats.students,
            value: String(totals.students),
          },
          { label: text.overview.stats.results, value: String(totals.results) },
          {
            label: text.overview.stats.passRate,
            value: formatPercent(totals.passed, totals.results),
          },
          {
            label: text.overview.stats.average,
            value: formatScore(totals.average),
          },
        ]}
      />

      {insights.isError ? (
        <ErrorState
          error={insights.error}
          onRetry={() => void insights.refetch()}
          labels={shell.error}
        />
      ) : (
        <>
          <SearchInput
            label={text.overview.searchLabel}
            value={values.search}
            onChange={(event) => setValue("search", event.target.value)}
          />
          <DataTable
            caption={text.overview.title}
            columns={columns}
            rows={pageRows}
            rowKey={(row) => row.code}
            onRowActivate={(row) =>
              navigate(`/admin/schools/${row.code}/results`)
            }
            isLoading={insights.isLoading || values.term === ""}
            empty={
              <EmptyState
                title={text.overview.emptyTitle}
                description={text.overview.emptyBody}
              />
            }
          />
          <Pagination
            meta={{
              total: filtered.length,
              per_page: PAGE_SIZE,
              current_page: currentPage,
              last_page: lastPage,
            }}
            onPageChange={setPage}
            labels={{
              previous: shell.common.previous,
              next: shell.common.next,
              summary: (meta) =>
                shell.common.pageSummary(
                  meta.current_page,
                  meta.last_page,
                  meta.total,
                ),
            }}
          />
        </>
      )}
    </div>
  );
}
