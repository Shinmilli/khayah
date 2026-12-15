import { draftEnOr } from './draftEn'

/** 저장된 영문이 있으면 그 문장, 없으면 국문에서 만든 영어. */
export function preferEnglish(korean: string, english?: string | null): string {
  const saved = english?.trim() ?? ''
  if (saved && !/[가-힣]/.test(saved)) return saved
  return draftEnOr(korean)
}

export function localeText(locale: 'ko' | 'en', korean: string, english?: string | null): string {
  return locale === 'en' ? preferEnglish(korean, english) : korean
}
