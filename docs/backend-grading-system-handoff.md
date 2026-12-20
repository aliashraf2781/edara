# Backend Handoff — Grading, Qualitative & Color Degree System

**Date:** 2026-12-20
**Branch:** `feat/dayos-design-system`
**Audience:** Backend team (`Modules\School`, `ResultSheetParser`, admin results API)
**Supersedes / extends:** §2 and §5 of `docs/frontend-grading-import.md`

---

## 1. Overview & Goal

This handoff aligns the backend with the updated **qualitative, color, and quantitative degree system** across all Egyptian school stages (`grade.level` `1`–`12`).

**What changed on the frontend:**
- Dashboard, student statistics (`/admin/schools/:code/students/:id`), report-card modals, results list, and archive screens **no longer collapse** `qualitative_rating` values into `اجتياز` / `اجتاز`.
- They now render the full Arabic expectation label via the shared helper `qualitativeRatingLabel()` (`src/lib/qualitative.ts`):
  - `exceeds_expectations` → `يفوق التوقعات`
  - `meets_expectations` → `يلبي التوقعات`
  - `sometimes_meets_expectations` → `يلبي التوقعات أحيانًا`
  - `below_expectations` → `أقل من المتوقع`
- Excel sheet import/template helpers (`src/lib/sheets/*`) continue to keep `PASSED_LABEL = 'اجتياز'` and `FAILED_LABEL = 'لم يجتز'` for pass/fail sheet cells.
- The print extract (`src/portals/admin/screens/results/extract/verdict.ts`) was kept unmodified on this branch — see **§4.3** for the exact `print_group` bug surfaced during testing and how to fix it cleanly at the data/API level.

---

## 2. Stages & Grade Levels (`grade.level` `1`–`12`)

The backend MUST always populate `grade.level` as an integer `1`–`12` on reference grades and student records so both portals and the print extract can determine the stage without regex-parsing Arabic grade names.

| Stage | Arabic stage | `grade.level` | Primary grading model | Core subjects | Formative / activity subjects | Print extract verdict |
|---|---|---|---|---|---|---|
| Lower Primary | الصف الأول–الثاني الابتدائي | `1`–`2` | **Qualitative only** (`grading_type: 'qualitative'`, no numeric marks) | Expectation phrase (`qualitative_rating`) | Expectation phrase (`qualitative_rating`) — **NOT** `اجتاز` | Expectation phrases (`يفوق التوقعات` … `أقل من المتوقع`) |
| Upper Primary | الصف الثالث–السادس الابتدائي | `3`–`6` | **Mixed** (`numeric` + `qualitative` in the same grade) | Numeric (`score` / `max_score`) + **Color band** (`أزرق` / `أخضر` / `أصفر` / `أحمر`) | Pass/fail (`اجتاز` / `لم يجتز`) when formative/activity | Colors for core subjects; `اجتاز` / `لم يجتز` for formative/activity |
| Preparatory | الصف الأول–الثالث الإعدادي | `7`–`9` | **Mixed** (`numeric` + `qualitative`) | Numeric (`score` / `max_score`) | Qualitative rating in UI; `اجتاز` / `لم يجتز` if pass/fail | Numeric score; `اجتاز` / `لم يجتز` fallback when no qualitative rating |
| Secondary | الصف الأول–الثالث الثانوي | `10`–`12` | **Mixed** (`numeric` + `qualitative`) | Numeric (`score` / `max_score`) | Qualitative rating in UI; `اجتاز` / `لم يجتز` if pass/fail | Numeric score; `اجتاز` / `لم يجتز` fallback when no qualitative rating |

### International Primary Extract (`?kind=international`)
Applies to **Primary only (`grade.level` `1`–`6`)**:
- **Grades `1`–`3`:** 2 printed columns only — **اللغة العربية** and **التربية الدينية** (Social Studies is not taught).
- **Grades `4`–`6`:** 3 printed columns — **اللغة العربية**, **الدراسات الاجتماعية**, and **التربية الدينية**.
- **Minimum-mark row (`الدرجة الصغرى`):** Printed on Grades `1`–`2` only; omitted on Grades `3`–`6`.
- Renders ratings-only table when every recorded subject is `qualitative`; numeric table otherwise (or when no records exist, leaving blanks to fill by hand).

---

## 3. The 4-Band Degree Scale (Expectations, Colors & Percentages)

Every qualitative result and every color-banded numeric result maps to the same **4 fixed enum values**. There is **no fifth `passed` / `اجتاز` enum value** — pass/fail is always derived from the band.

| `qualitative_rating` enum | Lower Primary (`1`–`2`) & UI label | Upper Primary (`3`–`6`) color word | Percentage threshold (when derived from numeric `score / max_score`) | `passed` |
|---|---|---|---|---|
| `exceeds_expectations` | `يفوق التوقعات` | `ازرق` (Blue) | `>= 85%` | `true` |
| `meets_expectations` | `يلبي التوقعات` | `اخضر` (Green) | `>= 65%` and `< 85%` | `true` |
| `sometimes_meets_expectations` | `يلبي التوقعات أحيانًا` | `اصفر` (Yellow) | `>= 50%` and `< 65%` | `true` |
| `below_expectations` | `أقل من المتوقع` | `احمر` (Red) | `< 50%` | `false` |

**Note on old UI labels:** Previous docs and report-card tables used shortened phrases (`التوقعات`, `أحيانا التوقعات`, `أقل من التوقعات`). The **canonical UI phrasing** in `src/lib/qualitative.ts` is now:
- `exceeds_expectations` → `يفوق التوقعات`
- `meets_expectations` → `يلبي التوقعات`
- `sometimes_meets_expectations` → `يلبي التوقعات أحيانًا`
- `below_expectations` → `أقل من المتوقع`

**Numeric edge cases:**
- When `max_score` is present and `> 0`: `percent = (score / max_score) * 100`.
- When `max_score` is `null` or `0`: `percent = score` directly.
- Custom pass marks override the default 50% pass check for `passed` — e.g. **التربية الدولية** has `max_score: 100, pass_score: 70` (see §4.2). The backend remains the single source of truth for `Result.passed`.
- Absent students: `is_absent: true`, `score: null`, `qualitative_rating: null`, `passed: false` (never stored as `0` or `below_expectations`).

---

## 4. Subject Types (`grading_type`) & Print Column Groups (`print_group`)

### 4.1 Orthogonal Fields on `GradeSubject`

- **`grading_type`**: `'numeric' | 'qualitative'`
  - `'numeric'`: stores `score`, `max_score`, `pass_score`; `qualitative_rating` is `null`.
  - `'qualitative'`: stores `qualitative_rating` (4-band enum); `max_score`, `pass_score`, and `score` are `null`.
- **`print_group`**: `'pass_fail' | 'formative' | 'attendance' | null`
  - Controls the **printed column-group header** across the top of the official Grades 4–6 extract:

| `print_group` value | Printed Arabic header |
|---|---|
| `'pass_fail'` | `مواد نجاح ورسوب` |
| `'formative'` | `تقييم تكويني` |
| `'attendance'` | `مواد نجاح بنسبة حضور ٨٠٪` |
| `null` (`blank`) | *(empty header cell)* |

### 4.2 Grades 4–6 Reference Curriculum (`src/lib/curriculum-blueprint.ts`)

| Order | Key | Arabic name | `grading_type` | `max_score` | `pass_score` | `print_group` |
|---:|---|---|---|---:|---:|---|
| 1 | `arabic` | اللغة العربية | `numeric` | `100` | `50` | `pass_fail` |
| 2 | `math` | الرياضيات | `numeric` | `100` | `50` | `pass_fail` |
| 3 | `social` | الدراسات الاجتماعية | `numeric` | `100` | `50` | `pass_fail` |
| 4 | `science` | العلوم | `numeric` | `100` | `50` | `formative` |
| 5 | `english` | اللغة الانجليزية | `numeric` | `100` | `50` | `attendance` |
| 6 | `ict` | تكنولوجيا المعلومات والاتصالات | `numeric` | `100` | `50` | `attendance` |
| 7 | `international` | التربية الدولية | `numeric` | `100` | **`70`** | `attendance` |
| 8 | `level-1` | مستوى (رابع/خامس/سادس) (١) | `numeric` | `100` | `50` | `attendance` |
| 9 | `level-2` | مستوى (رابع/خامس/سادس) (٢) | `numeric` | `100` | `50` | `attendance` |
| 10 | `tokatsu` | توكاتسو | `qualitative` | `null` | `null` | `null` (`blank`) |
| 11 | `pe` | التربية البدنية والصحية | `qualitative` | `null` | `null` | `null` (`blank`) |
| 12 | `art` | التربية الفنية | `qualitative` | `null` | `null` | `null` (`blank`) |
| 13 | `music` | التربية العقلية و الموسيقية | `qualitative` | `null` | `null` | `null` (`blank`) |

### 4.3 Critical Issue Found: Why Subjects Appeared as `اجتاز`

In the current print extract logic (`src/portals/admin/screens/results/extract/verdict.ts`):
```ts
function isFormative(subject: StudentTermSubject, gradeLevel: number | undefined) {
  if (isNonFormativeSubject(subject.subject_name)) return false
  return subject.print_group === 'formative' || isUpperPrimary(gradeLevel)
}
```
And `subjectVerdict()` checks `isFormative()` **before** `isLowerPrimary(gradeLevel)` and `isUpperPrimary(gradeLevel)`.

**Two bugs caused real subjects to print `اجتاز` instead of their expectation rating or color:**
1. **Grades 1–2 (`isLowerPrimary`):** Subjects like `متعدد التخصصات`, `القيم واحترام الاخر`, `التربية البدنية`, and `أنشطة التوكاتسو` are arriving from the API with `print_group: 'formative'`. Because `isFormative()` ran before `isLowerPrimary()`, they printed **`اجتاز`** instead of **`يفوق التوقعات` / `يلبي التوقعات` / `يلبي التوقعات أحيانًا` / `أقل من المتوقع`**.
2. **Grades 3–6 (`isUpperPrimary`):** Because `|| isUpperPrimary(gradeLevel)` defaults every non-whitelisted subject to formative, any subject whose Arabic name does **not** match one of the 9 regexes in `src/portals/admin/screens/results/subject-slots.ts` (`عربي`, `انجليز`, `لغه ... ثانيه/فرنسي/الماني`, `رياضيات/حساب`, `دينيه/الدين`, `مستوي/رفيع`, `دراسات/اجتماعي`, `علوم`, `ict/تكنولوجيا`) prints **`اجتاز`** even when it has a numeric score or a qualitative band!

**Note:** `العلوم` (`science`) is in `print_group: 'formative'` for its *printed column header*, yet it is explicitly in `NON_FORMATIVE_PATTERNS` so its verdict shows a **color band**, not `اجتاز`. This proves `print_group` and *verdict display mode* are **two distinct concepts**.

---

## 5. Sheet Import Parser (`ResultSheetParser`) Recognition Rules

Update the importer synonym map so all legacy phrases, new expectation phrases, color words, and pass/fail fallbacks normalize cleanly into the 4 enum values:

| Accepted sheet text (after tatweel/hamza/taa-marbuta folding) | Maps to `qualitative_rating` |
|---|---|
| `يفوق`, `يفوق التوقعات`, `ازرق`, `أزرق`, `blue` | `exceeds_expectations` |
| `متمكن`, `يلبي التوقعات`, `يلبى التوقعات`, `التوقعات`, `اخضر`, `أخضر`, `green`, `اجتاز`, `اجتياز`, `ناجح`, `pass` | `meets_expectations` |
| `يلبي التوقعات احيانا`, `يلبي التوقعات أحيانا`, `احيانا التوقعات`, `أحيانا التوقعات`, `اصفر`, `أصفر`, `yellow` | `sometimes_meets_expectations` |
| `يحتاج دعم`, `اقل من المتوقع`, `أقل من المتوقع`, `اقل من التوقعات`, `أقل من التوقعات`, `احمر`, `أحمر`, `red`, `لم يجتز`, `لم يجتاز`, `راسب`, `fail` | `below_expectations` |

**Absence markers** (always stored as `is_absent: true`, `score: null`, `qualitative_rating: null`, never as `invalid_score` / `invalid_rating`):
- `غ`, `غياب`, `#VALUE!`

**Important:** Never convert a qualitative subject's missing/unrecognized value into `0` or `meets_expectations` — return an `invalid_rating` row error so the operator can fix it.

---

## 6. API Contract & Recommended Backend Actions

### 6.1 Fields Consumed by Frontend

| Resource | Required fields |
|---|---|
| `ReferenceGrade` / `Grade` | `id`, `code`, `name`, **`level`** (`1`–`12`, required — avoid `null`) |
| `GradeSubject` (`Subject`) | `id`, `grade_subject_id`, `subject_id`, `grade_id`, `code`, `name`, `grading_type`, `print_group`, `max_score`, `pass_score`, `is_active` |
| `Result` | `grading_type`, `score`, `max_score`, `pass_score`, `qualitative_rating` (4-band enum or `null`), `is_absent`, `status`, `passed` |
| `StudentTermSubject` | `subject_id`, `subject_name`, `grading_type`, `print_group`, `score`, `max_score`, `pass_score`, `qualitative_rating`, `is_absent`, `passed` |
| `ArchivedResult` | `is_absent`, `score`, `max_score`, `qualitative_rating` (4-band enum or `null`) |

### 6.2 Proposed Explicit Field (Eliminates Frontend Regex Guessing)

Add a nullable enum field on `GradeSubject` and `StudentTermSubject`:

```ts
verdict_mode?: 'expectations' | 'color' | 'pass_fail' | 'numeric'
```

| `verdict_mode` | How frontend & print extract render the verdict |
|---|---|
| `'expectations'` | `يفوق التوقعات` / `يلبي التوقعات` / `يلبي التوقعات أحيانًا` / `أقل من المتوقع` (Grades 1–2 default) |
| `'color'` | `ازرق` / `اخضر` / `اصفر` / `احمر` derived from `score / max_score` or `qualitative_rating` (Grades 3–6 core subjects) |
| `'pass_fail'` | `اجتاز` / `لم يجتز` derived from `passed` (non-graded / activity / attendance-only subjects in Grades 3+) |
| `'numeric'` | Raw numeric mark + `passed` verdict (Preparatory / Secondary numeric subjects) |

With `verdict_mode`, `print_group` stays purely for the printed table column header (`مواد نجاح ورسوب` / `تقييم تكويني` / `مواد نجاح بنسبة حضور ٨٠٪` / blank) and never accidentally turns a Grades 1–2 subject into `اجتاز`.

### 6.3 Backend Checklist

1. **Always populate `grade.level` (`1`–`12`)** across reference, student detail, and roster endpoints.
2. **Stop tagging Grades `1`–`2` subjects as `print_group: 'formative'`** if `formative` is intended to mean pass/fail (`اجتاز`) — set `print_group: null` for Lower Primary subjects (they don't print group headers anyway).
3. **Add `verdict_mode`** on `GradeSubject` and `StudentTermSubject` so the print extract and dashboards stop relying on `NON_FORMATIVE_PATTERNS` Arabic name regexes.
4. **Update `ResultSheetParser`** with the complete synonym table in **§5** (new expectation wording `يلبي التوقعات` / `يلبي التوقعات أحيانًا` / `أقل من المتوقع`, plus color words `أزرق` / `أخضر` / `أصفر` / `أحمر`, and `لم يجتز`).
5. **Keep server-side `passed` calculation authoritative:**
   - Qualitative: `qualitative_rating !== null && qualitative_rating !== 'below_expectations'`.
   - Numeric: `score !== null && !is_absent && score >= pass_score` (respecting custom thresholds such as `70` for `التربية الدولية`).
   - Absent: `is_absent === true` → `passed: false`, `score: null`, `qualitative_rating: null`.
6. **Return full `qualitative_rating` enum** on **all** endpoints (`results`, `student-detail`, `archive`, `report-card`) — never pre-format it as `اجتاز` on the backend.
7. **Update `school:seed-academics`** so newly seeded Grades 1–2 subjects default to `grading_type: 'qualitative'`, `max_score: null`, `pass_score: null`, `print_group: null` (or `verdict_mode: 'expectations'`).
