import { useLayoutEffect, useRef } from 'react'
import { applyDraftEnglish } from '../../i18n/draftEn'
import { useLocale } from '../../i18n/LocaleContext'
import { applyKayaFields } from './applyKayaFields'
import { useKayaPages } from './useKayaPages'

export function KayaBoundHtml({ html, className }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const doc = useKayaPages()
  const { locale } = useLocale()

  useLayoutEffect(() => {
    const root = ref.current
    if (!root) return
    root.innerHTML = html
    if (doc) applyKayaFields(root, doc, locale)
    if (locale === 'en') applyDraftEnglish(root)
  }, [html, doc, locale])

  return <div ref={ref} className={className} />
}
