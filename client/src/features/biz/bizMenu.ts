import { draftEnOr } from '../../i18n/draftEn'
import { CLEARED_LOCALE } from '../../i18n/localeText'
import type { Locale } from '../../i18n/locale'
import { PATH } from '../../i18n/routes'
import type { BizMenuItem } from './bizSupportTypes'

/** 사업 공통 설정에서 이름을 고치는 상위 메뉴 */
const TOP_MENU_KEYS = new Set(['domestic', 'overseas', 'advocacy', 'researchSocial'])

const DEFAULT_KO: Record<string, string> = {
  domestic: '국내사업',
  overseas: '해외사업',
  advocacy: '연구사업',
  researchSocial: '소셜비즈니스',
}

export const BIZ_MENU_PATH: Record<string, string> = {
  domestic: '/business/domestic',
  domesticEducation: '/business/domestic/education',
  domesticProjects: '/business/domestic/projects',
  overseas: '/business/overseas',
  overseasEducation: '/business/overseas/education',
  overseasVolunteer: '/business/overseas/volunteer',
  overseasProjects: '/business/overseas/projects',
  advocacy: '/business/advocacy',
  researchProjects: '/business/advocacy/projects',
  researchSocial: '/business/social',
  socialAcademy: '/business/social/academy',
  socialComfort: '/business/social/color-and-comfort',
}

const HUB_PATH_MENU: Record<string, string> = {
  [PATH.businessDomestic]: 'domestic',
  [PATH.businessOverseas]: 'overseas',
  [PATH.businessAdvocacy]: 'advocacy',
  [PATH.businessSocial]: 'researchSocial',
}

export function isSiteLink(value: string): boolean {
  const raw = value.trim()
  return raw.startsWith('/') || /^https?:\/\//i.test(raw)
}

/** 페이지 이름이면 그 메뉴의 사이트 경로를 쓴다. 이미 경로·주소면 그대로 둔다. */
export function publishedMenuHref(key: string, fallback: string, target?: string | null): string {
  const raw = (target ?? '').trim()
  if (isSiteLink(raw)) return raw
  return BIZ_MENU_PATH[key] || fallback
}

export function menuFieldHref(key: string, target?: string | null): string {
  return publishedMenuHref(key, BIZ_MENU_PATH[key] ?? '', target)
}

/** 사업 공통 설정의 메뉴명 칸과 같은 문장. 저장된 영문이 없으면 그 칸에 채워 둔 시안 영문을 쓴다. */
export function publishedMenuLabel(
  menu: BizMenuItem[] | undefined,
  key: string,
  locale: Locale,
  fallback: string,
): string {
  if (!TOP_MENU_KEYS.has(key)) return fallback
  const row = menu?.find((item) => item.key === key)
  if (!row) return fallback
  if (locale === 'en') {
    if (row.labelEn === CLEARED_LOCALE) return ''
    const saved = row.labelEn?.trim() ?? ''
    if (saved && !/[가-힣]/.test(saved)) return saved
    const source = (saved && /[가-힣]/.test(saved) ? saved : row.label?.trim()) || ''
    if (!source) return fallback
    if (!/[가-힣]/.test(source)) return source
    const translated = draftEnOr(source)
    if (translated && translated !== source) return translated
    return fallback
  }
  return row.label?.trim() || fallback
}

export function hubMenuTitle(menu: BizMenuItem[] | undefined, pathKey: string, locale: Locale): string {
  const key = HUB_PATH_MENU[pathKey]
  if (!key) return ''
  return publishedMenuLabel(menu, key, locale, '')
}

/** 메뉴명을 비웠을 때 화면에 남는 기본 표기. 이 글자면 메뉴명을 따른다. */
const MENU_DISPLAY: Record<string, string[]> = {
  domestic: ['국내사업', 'Programs in Korea', 'Domestic Programs', 'PROGRAMS IN KOREA', 'DOMESTIC PROGRAMS'],
  overseas: ['해외사업', 'Global Programs', 'Overseas Programs', 'GLOBAL PROGRAMS', 'OVERSEAS PROGRAMS'],
  advocacy: ['연구사업', 'Research', 'Research Programs', 'RESEARCH'],
  researchSocial: ['소셜비즈니스', '소셜 비즈니스', 'Social Business', 'Social business', 'SOCIAL BUSINESS'],
}

/** 메뉴명을 기본값에서 바꿔 저장했을 때만. 배너 작은 글자처럼 시안 문장을 유지하는 자리에 쓴다. */
export function menuLabelOverride(menu: BizMenuItem[] | undefined, key: string, locale: Locale): string | null {
  if (!TOP_MENU_KEYS.has(key)) return null
  const row = menu?.find((item) => item.key === key)
  if (!row) return null
  if (locale !== 'en') return row.label?.trim() || null
  if (row.labelEn === CLEARED_LOCALE) return null
  const saved = row.labelEn?.trim() ?? ''
  if (saved && !/[가-힣]/.test(saved)) return saved
  const ko = row.label?.trim()
  if (ko && ko !== DEFAULT_KO[key]) {
    if (!/[가-힣]/.test(ko)) return ko
    const translated = draftEnOr(ko)
    if (translated && translated !== ko) return translated
  }
  return null
}

/** 배너 작은 영문. 기본 문구일 때만 영문 메뉴명으로 바꾼다. */
export function menuEyebrow(menu: BizMenuItem[] | undefined, key: string, designed: string): string {
  const current = designed.trim()
  const stock = !current || (MENU_DISPLAY[key] ?? []).some((name) => name.toUpperCase() === current.toUpperCase())
  const label = menuLabelOverride(menu, key, 'en')
  if (stock && label) return label.toUpperCase()
  return current
}

/** `DOMESTIC · 국내사업`처럼 메뉴명이 한 칸인 글자를 저장된 메뉴명으로 바꾼다. */
export function withMenuLabel(text: string, menu: BizMenuItem[] | undefined, locale: Locale): string {
  if (!menu?.length || !text) return text
  return text
    .split(' · ')
    .map((part) => {
      const match = part.match(/^(\s*)(.*?)(\s*)$/)
      if (!match) return part
      const core = match[2]
      const key = Object.entries(MENU_DISPLAY).find(([, names]) => names.includes(core))?.[0]
      if (!key) return part
      const label = menuLabelOverride(menu, key, locale)
      if (!label || label === core) return part
      return `${match[1]}${label}${match[3]}`
    })
    .join(' · ')
}

export function applyMenuNameLabels(root: ParentNode, menu: BizMenuItem[] | undefined, locale: Locale): void {
  if (!menu?.length) return
  root.querySelectorAll<HTMLElement>('*').forEach((el) => {
    for (const child of el.childNodes) {
      if (child.nodeType !== Node.TEXT_NODE) continue
      const value = child.nodeValue ?? ''
      const next = withMenuLabel(value, menu, locale)
      if (next !== value) child.nodeValue = next
    }
  })
}

export function withMenuHrefs<T extends { key: string; to: string; children?: T[] }>(
  links: T[],
  menu: BizMenuItem[] | undefined,
): T[] {
  return links.map((link) => {
    const row = menu?.find((item) => item.key === link.key)
    return {
      ...link,
      to: publishedMenuHref(link.key, link.to, row?.target),
      children: link.children ? withMenuHrefs(link.children, menu) : link.children,
    }
  })
}
