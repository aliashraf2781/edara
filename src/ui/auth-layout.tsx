import type { ReactNode } from 'react'
import type { Dict } from '~/lib/i18n/locales'
import { useDict } from '~/lib/i18n/use-dict'
import { Logo } from './logo'
import { LocaleToggle, ThemeToggle } from './preference-controls'

const brandText: Dict<{ mark: string; tagline: string; edition: string }> = {
  ar: {
    mark: 'إدارة',
    tagline: 'نظام موحّد لإدارة المدارس وتتبّع نتائج الطلاب',
    edition: 'نظام السجلات',
  },
  en: {
    mark: 'Edara',
    tagline: 'One system for running schools and tracking student results',
    edition: 'Records OS',
  },
}

interface AuthLayoutProps {
  eyebrow: string
  title: string
  subtitle: string
  children: ReactNode
  preferenceLabels: { language: string; theme: string }
}

export function AuthLayout({
  eyebrow,
  title,
  subtitle,
  children,
  preferenceLabels,
}: AuthLayoutProps) {
  const brand = useDict(brandText)

  return (
    <div className="flex min-h-dvh bg-paper text-ink">
      <aside className="relative hidden w-[42%] max-w-lg shrink-0 overflow-hidden bg-inverted p-10 text-inverted-foreground lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-dotted text-inverted-foreground opacity-[0.06]"
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Logo className="size-10" />
            <p className="text-h2 font-semibold">{brand.mark}</p>
          </div>
          <span className="rounded-pill border border-inverted-muted/30 px-3 py-1 font-mono text-xs text-inverted-muted">
            {brand.edition}
          </span>
        </div>

        <div className="relative flex flex-col gap-4">
          <span className="h-1 w-12 bg-accent" aria-hidden="true" />
          <p className="heading-display max-w-sm text-hero text-inverted-foreground">
            {brand.tagline}
          </p>
        </div>

        <p className="relative font-mono text-xs text-inverted-muted" dir="ltr">
          © {new Date().getFullYear()} EDARA
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-end gap-2 p-4 sm:p-6">
          <LocaleToggle label={preferenceLabels.language} />
          <ThemeToggle label={preferenceLabels.theme} />
        </div>

        <main className="flex flex-1 items-center justify-center px-4 pb-12 sm:px-6 sm:pb-16">
          <div className="flex w-full max-w-md flex-col gap-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <Logo className="size-12 lg:hidden" />
              <p className="label-micro">{eyebrow}</p>
              <h1 className="heading-display text-display text-ink">{title}</h1>
              <p className="text-small text-muted">{subtitle}</p>
            </div>

            <div className="rounded-featured bg-surface p-6 sm:p-8">{children}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
