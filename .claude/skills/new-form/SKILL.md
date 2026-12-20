---
name: new-form
description: Build a form with React Hook Form, Zod validation, shadcn Field components, translated labels and errors, and safe submit handling. Use when the user asks for a form, create/edit dialog, or input screen.
---

# New Form

Read `.claude/rules/ux.md`, `security.md`, `localization.md`.

## Steps
1. **Schema** in `features/<f>/schemas/<name>.schema.ts`. Messages are **translation keys**, not text:
   ```ts
   export const invoiceSchema = z.object({
     customer: z.string().min(1, 'common:validation.required'),
     amount: z.number().int().positive('common:validation.positive'),
   })
   export type InvoiceFormValues = z.infer<typeof invoiceSchema>
   ```
2. **Hook** `use-<name>-form.ts`: `useForm({ resolver: zodResolver(schema), defaultValues })` + the submit mutation (TanStack Query). Returns what the UI needs.
3. **Component** `<name>-form.tsx`: pure UI using `Field`, `Label`, `Input`/`Select`/…; error shown under the field via `t(error.message)`.
4. UX requirements:
   - Real labels, required marks, correct `type` / `inputMode` / `autoComplete`.
   - Submit button shows `Spinner` and is disabled while pending (no double submit).
   - Focus first invalid field; keep input on error; toast on success/failure.
   - Warn on unsaved changes when closing.
5. Money fields store **integer minor units**; format only for display.
6. Add `ar` + `en` keys (use `add-translation`).

## Done when
Schema, hook and UI are separate files, each within size limits.
