---
name: add-translation
description: Add or change user-facing text in both Arabic and English locale files with matching keys, and replace hard-coded strings with t() calls. Use whenever UI text is added, edited, or found hard-coded.
---

# Add Translation

Read `.claude/rules/localization.md`.

## Steps
1. Find the namespace (`src/locales/{ar,en}/<feature>.json`). Shared words (save, cancel, loading…) go in `common.json` — **reuse existing `common` keys first**.
2. Add the key to **both** `ar` and `en` with the same path. Semantic nested keys: `status.paid`, `actions.save`. Never use the English sentence as key.
3. Dynamic text: `{{name}}` interpolation. Counts: plural keys (`_one`, `_other`; Arabic adds `_zero _two _few _many`).
4. In code: `const { t } = useTranslation('<namespace>')` → `t('status.paid')`. Cover `placeholder`, `aria-label`, `alt`, `title`, toasts.
5. Enums/constants store `labelKey`, not label text.
6. Verify both files have identical key sets and valid JSON.

## Never
- Concatenate strings or translate inside services/utils.
- Put a language in a URL or route.
