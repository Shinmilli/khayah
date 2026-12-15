import { draftEnOr } from '../../i18n/draftEn'
import { CLEARED_LOCALE } from '../../i18n/localeText'
import type { AdminEditLocale } from './components/AdminLocaleTabs'

const STRUCTURAL = /(?:photo|image|src|href|url|logo|icon|json|mode|align|side|order|bg|band|size|color)$/i

export function isStructuralField(key: string): boolean {
  return (
    key.endsWith('On') ||
    key.endsWith('Order') ||
    key.endsWith('Mode') ||
    key.endsWith('Side') ||
    STRUCTURAL.test(key)
  )
}

function plainFromHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&amp;/g, '&')
}

function translatedPlain(plain: string): string {
  const whole = draftEnOr(plain)
  if (!/[가-힣]/.test(whole) || !plain.includes('\n')) return whole
  return plain
    .split('\n')
    .map((line) => draftEnOr(line))
    .join('\n')
}

function translateHtml(html: string): string {
  const emphasis = html.match(/<span[^>]*>([^<]*)<\/span>/)
  const className = html.match(/<span[^>]*class="([^"]+)"/)?.[1] ?? ''
  const plain = plainFromHtml(html)
  const english = translatedPlain(plain)
  const word = emphasis?.[1]?.trim() ? draftEnOr(emphasis[1]) : ''
  if (!className || !word || !english.includes(word)) return english.replace(/\n/g, '<br />')
  return english
    .split('\n')
    .map((line) => (line.includes(word) ? line.replace(word, `<span class="${className}">${word}</span>`) : line))
    .join('<br />')
}

/** 영문 입력칸. 한 글자라도 고친 뒤에는 그 문장을 그대로 두고, 비우면 빈 칸을 유지한다. */
export function adminLocaleInput(locale: AdminEditLocale, korean: string, english?: string | null, key?: string): string {
  if (locale !== 'en') return korean
  if (english === CLEARED_LOCALE) return ''
  if (typeof english === 'string' && english.length > 0) return english
  return adminLocaleValue('en', korean, undefined, key)
}

/** 영문 탭에서 공개 영어 화면과 같은 문장. 저장된 영문이 있으면 그것을 쓴다. */
export function adminLocaleValue(locale: AdminEditLocale, korean: string, english?: string | null, key?: string): string {
  if (locale !== 'en') return korean
  if (english === CLEARED_LOCALE) return ''
  const saved = english?.trim() ? english : ''
  if (saved && !/[가-힣]/.test(saved)) return saved
  if (key && isStructuralField(key)) return korean
  const source = saved && /[가-힣]/.test(saved) ? saved : korean
  if (!source || !/[가-힣]/.test(source)) return source || saved || korean
  if (/^\s*[\[{]/.test(source)) return source
  if (/<[a-z]/i.test(source)) return translateHtml(source)
  return draftEnOr(source)
}

export function projectLocaleFields(fields: Record<string, string>, locale: AdminEditLocale): Record<string, string> {
  if (locale !== 'en') return fields
  const next = { ...fields }
  for (const [key, value] of Object.entries(fields)) {
    if (key.endsWith('.en')) continue
    next[key] = adminLocaleInput('en', value, fields[`${key}.en`], key)
  }
  return next
}
