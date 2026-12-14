import { draftEnOr } from '../../i18n/draftEn'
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
    const en = row.labelEn?.trim()
    if (en) return en
    const ko = row.label?.trim()
    if (ko && ko !== DEFAULT_KO[key]) {
      if (!/[가-힣]/.test(ko)) return ko
      const translated = draftEnOr(ko)
      if (translated && translated !== ko) return translated
    }
    return fallback
  }
  return row.label?.trim() || fallback
}

export function hubMenuTitle(menu: BizMenuItem[] | undefined, pathKey: string, locale: Locale): string {
  const key = HUB_PATH_MENU[pathKey]
  if (!key) return ''
  return publishedMenuLabel(menu, key, locale, '')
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
