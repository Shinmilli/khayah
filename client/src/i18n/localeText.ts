import { draftEnOr } from './draftEn'

/** 사용자가 영문을 비운 표시. 빈 문자열은 '아직 안 고침'이라 자동 번역이 다시 나온다. */
export const CLEARED_LOCALE = '\u200b'

export function commitLocaleEdit(value: string): string {
  return value === '' ? CLEARED_LOCALE : value
}

/** 저장된 영문이 있으면 그 문장, 없으면 국문에서 만든 영어. 비워 둔 영문은 빈 칸이다. */
export function preferEnglish(korean: string, english?: string | null): string {
  if (english === CLEARED_LOCALE) return ''
  const saved = english?.trim() ?? ''
  if (saved && !/[가-힣]/.test(saved)) return saved
  return draftEnOr(korean)
}

export function localeText(locale: 'ko' | 'en', korean: string, english?: string | null): string {
  return locale === 'en' ? preferEnglish(korean, english) : korean
}
