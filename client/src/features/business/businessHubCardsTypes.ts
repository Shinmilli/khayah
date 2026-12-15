import { CLEARED_LOCALE } from '../../i18n/localeText'

export const BUSINESS_HUBS = ['overseas', 'domestic'] as const
export type BusinessHub = (typeof BUSINESS_HUBS)[number]

export const BUSINESS_HUB_ICONS = ['education', 'volunteer', 'projects', 'people'] as const
export type BusinessHubIcon = (typeof BUSINESS_HUB_ICONS)[number]

export type BusinessHubCardLocaleCopy = {
  title: string
  description: string
  buttonLabel: string
}

export type BusinessHubCard = {
  id: string
  hub: BusinessHub
  order: number
  enabled: boolean
  href: string
  icon: BusinessHubIcon
  locales: {
    ko: BusinessHubCardLocaleCopy
    en: BusinessHubCardLocaleCopy
  }
}

export type BusinessHubCardsDocument = {
  version: 1
  cards: BusinessHubCard[]
}

export type BusinessHubCardPublic = {
  id: string
  hub: BusinessHub
  order: number
  href: string
  icon: BusinessHubIcon
  title: string
  description: string
  buttonLabel: string
}

export type BusinessHubCardsPublicDocument = {
  version: 1
  cards: BusinessHubCardPublic[]
}

export type BusinessHubEditLocale = 'ko' | 'en'

export const DEFAULT_BUSINESS_HUB_CARDS: BusinessHubCardsDocument = {
  version: 1,
  cards: [
    {
      id: 'overseas-education',
      hub: 'overseas',
      order: 1,
      enabled: true,
      href: '/business/overseas/education',
      icon: 'education',
      locales: {
        ko: {
          title: '교육',
          description:
            '기초학습, 진로탐색, 미래역량을 함께 키우는 교육을 운영하고 현지 교육의 질을 높입니다. 주민이 지역사회 성장에 주도적으로 참여할 기반을 마련합니다.',
          buttonLabel: '자세히 보기',
        },
        en: {
          title: 'Education',
          description:
            'Khayah runs education programs that build foundational learning, career exploration, and future skills together, and improves the quality of local education. Through this, residents recognize the need and possibility of change, and we help create the capacity and foundation for them to take the lead in community growth.',
          buttonLabel: 'Learn more',
        },
      },
    },
    {
      id: 'overseas-volunteer',
      hub: 'overseas',
      order: 2,
      enabled: true,
      href: '/business/overseas/volunteer',
      icon: 'volunteer',
      locales: {
        ko: {
          title: '해외봉사단',
          description:
            '국내 청소년·청년과 기업 등 다양한 참여자가 현지의 과제를 이해하고 함께 해결방안을 찾는 국제협력의 기회를 제공합니다.',
          buttonLabel: '자세히 보기',
        },
        en: {
          title: 'Overseas volunteers',
          description:
            'Khayah gives young people in Korea, companies, and participants with experience and passion across many fields the chance to understand local community challenges firsthand and seek solutions together. We propose and carry out practical models the field needs, so that sustainable community change and participants’ growth happen together.',
          buttonLabel: 'Learn more',
        },
      },
    },
    {
      id: 'overseas-projects',
      hub: 'overseas',
      order: 3,
      enabled: true,
      href: '/business/overseas/projects',
      icon: 'projects',
      locales: {
        ko: {
          title: '해외 진행사업',
          description:
            '참여자와 지역의 필요를 중심으로 기획하며, 주민과 지역사회가 스스로 변화를 이어갈 수 있는 자립 기반을 마련합니다.',
          buttonLabel: '자세히 보기',
        },
        en: {
          title: 'Active Projects',
          description:
            'Every Khayah overseas project centers on people — participants and the needs of the region — and is researched and carried out with the goal of leading change for communities and residents until they reach ultimate self-reliance.',
          buttonLabel: 'Learn more',
        },
      },
    },
    {
      id: 'domestic-education',
      hub: 'domestic',
      order: 1,
      enabled: true,
      href: '/business/domestic/education',
      icon: 'education',
      locales: {
        ko: {
          title: '교육',
          description: '한 사람이 자신의 가능성과 가치를 발견하고, 주체적으로 성장하도록 돕습니다.',
          buttonLabel: '자세히 보기',
        },
        en: {
          title: 'Education',
          description:
            'Khayah runs innovative education programs so that marginalized neighbors can grow with ways and values for thriving as members of society and nature.',
          buttonLabel: 'Learn more',
        },
      },
    },
    {
      id: 'domestic-projects',
      hub: 'domestic',
      order: 2,
      enabled: true,
      href: '/business/domestic/projects',
      icon: 'people',
      locales: {
        ko: {
          title: '국내 진행사업',
          description: "모든 국내사업은 '사람'과 '자연' 그리고 '미래'가 담기도록 기획하고 실행합니다.",
          buttonLabel: '자세히 보기',
        },
        en: {
          title: 'Active projects',
          description:
            "Every domestic Khayah project is researched and carried out so that ‘people,’ ‘nature,’ and the ‘future’ are all present within it.",
          buttonLabel: 'Learn more',
        },
      },
    },
  ],
}

export function publicCardsFromDocument(
  doc: BusinessHubCardsDocument,
  locale: BusinessHubEditLocale,
  hub?: BusinessHub,
): BusinessHubCardPublic[] {
  const text = (value: string) => (value === CLEARED_LOCALE ? '' : value)
  return [...doc.cards]
    .filter((card) => card.enabled && (!hub || card.hub === hub) && text(card.locales[locale].title).trim())
    .sort((a, b) => a.order - b.order)
    .map((card) => ({
      id: card.id,
      hub: card.hub,
      order: card.order,
      href: card.href,
      icon: card.icon,
      title: text(card.locales[locale].title),
      description: text(card.locales[locale].description),
      buttonLabel: text(card.locales[locale].buttonLabel),
    }))
}

export function isBusinessHubIcon(v: string): v is BusinessHubIcon {
  return (BUSINESS_HUB_ICONS as readonly string[]).includes(v)
}
