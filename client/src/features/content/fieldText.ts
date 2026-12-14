import type { Locale } from '../../i18n/locale'

const SHARED_ASSET = /(?:photo|image|src|href|url|logo|icon|json)$/i

/** 사진·이미지·주소·표는 언어별로 갈라 저장하지 않는다. */
export function sharedAssetKey(key: string): boolean {
  const base = key.endsWith('.en') ? key.slice(0, -3) : key
  return SHARED_ASSET.test(base)
}

export function sharedAssetValue(value: string): boolean {
  const trimmed = value.trim()
  return /<table[\s>]/i.test(trimmed) || trimmed.startsWith('[') || trimmed.startsWith('{')
}

/** 영어 값은 `키.en`에 있다. 비어 있으면 한국어 값을 쓴다. 사진·표는 항상 한국어 값을 쓴다. */
export function fieldText(fields: Record<string, string>, key: string, locale: Locale): string {
  if (sharedAssetKey(key) || sharedAssetValue(fields[key] ?? '')) return fields[key] ?? ''
  if (locale === 'en') {
    const en = fields[`${key}.en`]?.trim()
    if (en && !sharedAssetValue(en)) return fields[`${key}.en`] ?? en
  }
  return fields[key] ?? ''
}

/** 표시용 필드. 영어 키가 있으면 같은 기본 키 위에 덮어 디자인 템플릿이 그대로 읽게 한다. */
export function fieldsForLocale(fields: Record<string, string>, locale: Locale): Record<string, string> {
  if (locale !== 'en') return fields
  const next = { ...fields }
  for (const [key, value] of Object.entries(fields)) {
    if (!key.endsWith('.en') || !value.trim()) continue
    const base = key.slice(0, -3)
    if (sharedAssetKey(base) || sharedAssetValue(fields[base] ?? '') || sharedAssetValue(value)) continue
    next[base] = value
  }
  return next
}
