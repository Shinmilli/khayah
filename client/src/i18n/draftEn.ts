import { BUSINESS_EN } from './businessEn'
import { DRAFT_PAIRS } from './draftPairs'

/** 시안 영문. 검토용 자리표시는 표에 넣지 않았다. */

const EXTRA: Record<string, string> = {
  사단법인카야인터내셔널: 'KHAYAH International',
  카야인터내셔널: 'KHAYAH International',
  예금주사카야인터내셔널: 'Account Holder: KHAYAH International',
  홈카야인사말: 'Home > About KHAYAH > Greetings',
  납부방법: 'Payment Methods',
  후원방법보기: 'View Ways to Donate',
  후원하러가기: 'Donate Now',
  '03납부방법': '03 · Payment Methods',
  최순태: 'Soon-tae Choi',
  최순태대표: 'Soon-tae Choi, Representative of KHAYAH International',
  카야KHAYAH대표: 'Representative, KHAYAH International',
  카야대표: 'Representative, KHAYAH',
  국내후원자: 'Donors in Korea',
  해외후원자: 'Donors outside Korea',
  한국외지역에서후원하실때는이메일또는전화로문의해주시면해외송금방법을안내해드립니다:
    'If you are giving from outside Korea, contact us by email or phone and we will share international transfer instructions.',
  진행사업: 'Active Programs',
  전체: 'All',
  해외: 'Overseas',
  연도: 'Year',
  교육: 'Education',
  해외봉사단: 'Global Volunteers',
  긴급구호: 'Emergency Relief',
  연도미정: 'TBD',
  기간: 'Period',
  대상: 'Audience',
  협력: 'Partners',
  이전사진: 'Previous photo',
  다음사진: 'Next photo',
  함께걸어온시간: 'Years Together',
  '2016년5월설립': 'Founded in May 2016',
  함께한사람들: 'People Reached',
  국내외사업에직접참여한사람들: 'Participants in our local and global programs',
  함께한나라: 'Countries',
  한국본부미얀마키르기스스탄지부: 'Korea HQ · Myanmar · Kyrgyzstan Offices',
  함께한협력기관: 'Partners',
  정부학교현지NGO기업: 'Governments · Schools · Local NGOs · Companies',
  년: 'Years',
  명: 'People',
  개국: 'Countries',
  곳: 'Partners',
  주: 'weeks',
  홈: 'Home',
  청년: 'Youth',
  워크숍: 'Workshop',
  청년만1939세: 'Young Adults (Ages 19–39)',
  개발도상국중고등학생: 'Middle & High School Students from Developing Countries',
  협력기관: 'Partner Organizations',
  다른사업보기: 'Explore More Programs',
  MORE다른사업보기: 'Explore More Programs',
  국내사업: 'Programs in Korea',
  가치지향적미래지향적교육: 'Value-Driven & Future-Oriented Education',
  인간중심자연친화적교육: 'Human-Centric & Eco-Friendly Education',
  국내에서세계로이어지는개발협력: 'Development Cooperation Connecting Domestic to the World',
  해외사업: 'Global Programs',
  연구사업: 'Research Programs',
  소셜비즈니스: 'Social Business',
  해외교육: 'Global Education',
  KHAYAH영문표기: 'The Name “KHAYAH”',
  둥근Y자: 'Curved Y-Shape',
  만물을지으신하나님의손: 'God’s hands that created all things',
  작은원: 'Small Circle',
  하늘과땅곧지구: 'Skies and land—our Earth',
  인간: 'Human',
  하나님의형상대로지음받은존재: 'A precious being created in God’s image',
  권장: 'Recommended',
  우리: 'Woori',
  농협: 'NongHyup',
  국민: 'KB Kookmin',
  신한: 'Shinhan',
  예금주: 'Account holder',
  카야가지키는다섯가지가치: 'Five Core Values of KHAYAH',
  카야의핵심가치: 'KHAYAH’s Core Values',
  정의와방향: 'Purpose & Direction',
  회복: 'restoration',
  세상을밝히는빛: 'Light Up the World',
  나아갈방향: 'Future Direction',
  다섯가지가치: 'Five Core Values',
  하나의변화를만듭니다: 'One Change',
  핵심가치5가지: 'Five core values',
  정의: 'Purpose',
  비전: 'Vision',
  미션: 'Mission',
  전문위원회: 'Professional Advisors',
  사업메뉴: 'Programs',
  사업하위메뉴: 'Program menu',
  경기청년기후특사단해외봉사단파견: 'Gyeonggi Youth Climate Envoy',
  진로를설계하는방법을익히는데도움이됐다: 'Helped me learn practical ways to design my future path',
  진로탐색의지가높아졌다: 'Significantly increased my motivation to explore new career options',
  직업선택기준이생겼다: 'Gained clear personal criteria for choosing my future career',
  운영진행만족도: 'Overall Program & Operation Satisfaction',
  새로운경험기회만족도: 'New Experience & Opportunity Satisfaction',
  만족도항목: 'Satisfaction metric',
  조사시점대상응답수: 'Survey date · Audience · Responses',
  소액결제: 'Micro-Payments',
  후원하위메뉴: 'Support menu',
  후원자구분: 'Donor type',
  이페이지목차: 'On this page',
  후원소개: 'About giving',
  후원문의: 'Donation inquiries',
  다시살아남을뜻하는단체명카야처럼여러분의인생에도진정한부흥카야가휘몰아치기를기원합니다:
    'Just as our name KHAYAH means “to live again,” I pray that a powerful wave of true revival, your very own KHAYAH, will fill your life as well.',
  필수동의2가지개인정보수집이용자동결제에체크합니다:
    'Check the two required consent items (Privacy policy agreement and recurring payment authorization).',
}

function norm(value: string): string {
  return value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/^\[\d+\s*문단\]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function squash(value: string): string {
  return norm(value).replace(/[^0-9A-Za-z가-힣]/g, '')
}

const bySquash = new Map<string, string>()
for (const [key, value] of DRAFT_PAIRS) {
  if (!bySquash.has(key)) bySquash.set(key, value)
}
for (const [key, value] of Object.entries(EXTRA)) bySquash.set(key, value)
for (const [key, value] of Object.entries(BUSINESS_EN)) bySquash.set(squash(key), value)

const buckets = new Map<number, Array<[string, string]>>()
for (const entry of bySquash) {
  const list = buckets.get(entry[0].length) ?? []
  list.push(entry)
  buckets.set(entry[0].length, list)
}

function dice(a: string, b: string): number {
  if (a === b) return 1
  if (a.length < 2 || b.length < 2) return 0
  const bag = new Map<string, number>()
  for (let i = 0; i < a.length - 1; i++) {
    const gram = a.slice(i, i + 2)
    bag.set(gram, (bag.get(gram) ?? 0) + 1)
  }
  let hit = 0
  for (let i = 0; i < b.length - 1; i++) {
    const gram = b.slice(i, i + 2)
    const count = bag.get(gram) ?? 0
    if (count > 0) {
      hit += 1
      bag.set(gram, count - 1)
    }
  }
  return (2 * hit) / (a.length - 1 + (b.length - 1))
}

function candidates(length: number): Array<[string, string]> {
  const found: Array<[string, string]> = []
  const slack = Math.max(6, Math.round(length * 0.12))
  for (let size = length - slack; size <= length + slack; size++) {
    const list = buckets.get(size)
    if (list) found.push(...list)
  }
  return found
}

function one(text: string): string | null {
  const key = squash(text)
  if (!key) return null
  const exact = bySquash.get(key)
  if (exact) return exact
  if (key.length < 8) return null
  let best: string | null = null
  let score = 0
  for (const [candidate, english] of candidates(key.length)) {
    const next = dice(key, candidate)
    if (next > score) {
      score = next
      best = english
    }
  }
  return score >= 0.94 ? best : null
}

function numberedPhrase(source: string): string | null {
  const board = source.match(/^이사\s*[·・]\s*전문위원\s*(\d+)\s*명$/)
  if (board) return `${board[1]} Board Members & Advisors`
  const established = source.match(/^설립\s*(\d+)\s*년$/)
  if (established) return `Est. ${established[1]}`
  const offices = source.match(/^해외\s*지부\s*(\d+)\s*곳$/)
  if (offices) return `${offices[1]} Global Offices`
  return null
}

/** 시안에 있는 영문이면 그 문장을, 없으면 null. */
export function draftEn(text: string): string | null {
  const source = norm(text)
  if (!source || !/[가-힣]/.test(source)) return null
  const numbered = numberedPhrase(source)
  if (numbered) return numbered
  const direct = one(source)
  if (direct) return direct
  const parts = source.split(/(?<=[.!?])\s+/).filter(Boolean)
  if (parts.length < 2) return null
  const out: Array<string | null> = parts.map((part) => one(part))
  let index = 0
  while (index < parts.length) {
    if (out[index]) {
      index += 1
      continue
    }
    let matched = false
    for (let size = Math.min(4, parts.length - index); size >= 2; size--) {
      const joined = parts.slice(index, index + size).join(' ')
      const english = one(joined)
      if (!english) continue
      out[index] = english
      for (let cursor = index + 1; cursor < index + size; cursor++) out[cursor] = ''
      index += size
      matched = true
      break
    }
    if (!matched) index += 1
  }
  const covered = out.reduce((sum, part, i) => sum + (part ? squash(parts[i] ?? '').length : 0), 0)
  if (!out.some(Boolean) || covered < squash(source).length * 0.7) return null
  return out.filter(Boolean).join(' ')
}

export function draftEnOr(text: string): string {
  const translated = draftEn(text)
  if (translated) return translated
  if (!/[가-힣]/.test(text)) return text
  if (text.includes(' · ')) {
    const parts = text.split(' · ')
    const next = parts.map((part) => (/[가-힣]/.test(part) ? draftEn(part) : part))
    if (next.every(Boolean)) return next.join(' · ')
    const latin = parts.filter((part) => part.trim() && !/[가-힣]/.test(part))
    if (latin.length) return latin.join(' · ')
  }
  return text.replace(/[가-힣][^›|]*/g, (chunk) => {
    const trimmed = chunk.trim()
    const hit = draftEn(trimmed)
    return hit ? chunk.replace(trimmed, hit) : chunk
  })
}

/** 이 태그가 들어 있으면 부모의 글자만 통째로 바꾸지 않는다. 줄바꿈·인용·사진 틀을 유지하기 위해서다. */
const INLINE = new Set(['SPAN', 'B', 'STRONG', 'EM', 'I', 'A', 'SMALL', 'MARK'])
const TEXT_BLOCK = new Set(['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LI', 'FIGCAPTION', 'DT', 'DD', 'BLOCKQUOTE'])

const STRUCTURAL = new Set([
  'DIV', 'SECTION', 'ARTICLE', 'UL', 'OL', 'LI', 'TABLE', 'NAV', 'HEADER', 'FOOTER', 'FORM', 'FIGURE',
  'P', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'FIGCAPTION', 'IMG', 'SVG', 'PICTURE', 'VIDEO', 'IFRAME', 'BUTTON',
  'DL', 'DT', 'DD', 'HR', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TH', 'TD',
])

function readableText(el: HTMLElement): string {
  const parts: string[] = []
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) parts.push(node.nodeValue ?? '')
    else if (node instanceof HTMLElement && node.tagName === 'BR') parts.push('\n')
    else node.childNodes.forEach(walk)
  }
  walk(el)
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

function keepMark(source: string, english: string): string {
  const mark = source.match(/^[●•]/)?.[0]
  if (!mark || english.includes(mark)) return english
  return `${mark} ${english}`
}

function plainLength(node: Node): number {
  return (node.textContent ?? '').replace(/\s+/g, '').length
}

function snapToWord(text: string, index: number): number {
  if (index <= 0 || index >= text.length) return index
  if (/\s/.test(text[index] ?? '') || /\s/.test(text[index - 1] ?? '')) return index
  const previous = text.lastIndexOf(' ', index)
  const next = text.indexOf(' ', index)
  if (previous < 0) return next < 0 ? index : next
  if (next < 0) return previous + 1
  return index - previous <= next - index ? previous + 1 : next
}

function findPhrase(english: string, phrase: string): { start: number; end: number } | null {
  const needle = phrase.trim()
  if (needle.length < 2) return null
  const lower = english.toLowerCase()
  const target = needle.toLowerCase()
  let from = 0
  while (from < english.length) {
    const at = lower.indexOf(target, from)
    if (at < 0) return null
    const beforeOk = at === 0 || /[\s,."“”‘’—–-]/.test(english[at - 1] ?? '')
    const afterAt = at + needle.length
    const afterOk = afterAt >= english.length || /[\s,."“”‘’—–-]/.test(english[afterAt] ?? '')
    if (beforeOk && afterOk) return { start: at, end: afterAt }
    from = at + 1
  }
  return null
}

function accentPhrase(accent: Element): string | null {
  const raw = (accent.textContent ?? '').replace(/\s+/g, ' ').trim()
  if (!raw) return null
  return draftEn(raw) ?? (/[가-힣]/.test(raw) ? null : raw)
}

/** 강조 색(와인 스팬)은 두고, 그 자리에 해당하는 영문만 물들인다. */
function replaceKeepingAccent(el: HTMLElement, english: string): void {
  const accent = [...el.children].find((child) => child.tagName !== 'BR')
  const extras = [...el.children].filter((child) => child.tagName !== 'BR')
  if (!accent || extras.length !== 1) {
    el.textContent = english
    return
  }
  const phrase = accentPhrase(accent)
  const located = phrase ? findPhrase(english, phrase) : null
  let start = located?.start ?? -1
  let end = located?.end ?? -1
  if (start < 0) {
    let before = 0
    let after = 0
    let seen = false
    for (const node of el.childNodes) {
      if (node === accent) {
        seen = true
        continue
      }
      const size = plainLength(node)
      if (seen) after += size
      else before += size
    }
    const accentSize = plainLength(accent)
    const total = before + accentSize + after
    if (!total || !accentSize) {
      el.textContent = english
      return
    }
    start = snapToWord(english, Math.round((english.length * before) / total))
    end = Math.max(start, snapToWord(english, Math.round((english.length * (before + accentSize)) / total)))
  }
  let mid = english.slice(start, end)
  const leadSpace = mid.match(/^\s*/)?.[0] ?? ''
  const tailSpace = mid.match(/\s*$/)?.[0] ?? ''
  mid = mid.trim()
  if (!mid) {
    el.textContent = english
    return
  }
  const mark = accent.cloneNode(false) as HTMLElement
  mark.textContent = mid
  el.replaceChildren(
    document.createTextNode(english.slice(0, start) + leadSpace),
    mark,
    document.createTextNode(tailSpace + english.slice(end)),
  )
}

/** 영문 화면에서 아직 한국어로 남은 문장을 시안 영문으로 바꾼다. */
export function applyDraftEnglish(root: ParentNode): void {
  const visit = (el: HTMLElement) => {
    if (el.closest('[data-en-lock]')) return
    const elementChildren = [...el.children].filter((child) => child.tagName !== 'BR')
    const inlineOnly =
      TEXT_BLOCK.has(el.tagName) &&
      elementChildren.length > 0 &&
      elementChildren.every((child) => INLINE.has(child.tagName.toUpperCase()))
    const blocked =
      !inlineOnly &&
      (elementChildren.length > 1 ||
        elementChildren.some((child) => STRUCTURAL.has(child.tagName.toUpperCase())))
    const text = readableText(el)
    if (!blocked && /[가-힣]/.test(text)) {
      const direct = draftEn(text)
      const mixed = !direct && text.includes(' · ') ? draftEnOr(text) : null
      const english = direct ?? (mixed && mixed !== text ? mixed : null)
      if (english && english !== norm(text)) {
        replaceKeepingAccent(el, keepMark(text, english))
        return
      }
    }
    for (const child of [...el.children]) {
      if (child instanceof HTMLElement) visit(child)
    }
  }
  if (root instanceof HTMLElement) visit(root)
  else {
    for (const child of root.children) {
      if (child instanceof HTMLElement) visit(child)
    }
  }
  const walker = document.createTreeWalker(root as Node, NodeFilter.SHOW_TEXT)
  const texts: Text[] = []
  while (walker.nextNode()) texts.push(walker.currentNode as Text)
  for (const node of texts) {
    if (node.parentElement?.closest('[data-en-lock]')) continue
    const value = node.nodeValue ?? ''
    if (!/[가-힣]/.test(value)) continue
    const next = value.replace(/[가-힣][^›|]*/g, (chunk) => {
      const trimmed = chunk.trim()
      const hit = draftEn(trimmed)
      return hit ? chunk.replace(trimmed, hit) : chunk
    })
    if (next !== value) node.nodeValue = next
  }
  if ('querySelectorAll' in root) {
    root.querySelectorAll<HTMLElement>('[data-k$="kickerKo"]').forEach((el) => {
      if (/[가-힣]/.test(el.textContent ?? '')) {
        const prev = el.previousSibling
        if (prev?.nodeType === Node.TEXT_NODE && /·/.test(prev.nodeValue ?? '')) prev.remove()
        el.remove()
      }
    })
    root.querySelectorAll<HTMLElement>('[aria-label]').forEach((el) => {
      const label = el.getAttribute('aria-label') ?? ''
      if (!/[가-힣]/.test(label)) return
      const hit = draftEn(label)
      if (hit) el.setAttribute('aria-label', hit)
    })
  }
}
