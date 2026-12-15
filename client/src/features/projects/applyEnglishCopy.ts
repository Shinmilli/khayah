import { preferEnglish } from '../../i18n/localeText'
import type { EducationAxis, ProjectPageHeader, ProjectSetRecord, ProjectSetsDocument } from './projectSetTypes'

function lines(korean: string[], english?: string[]): string[] {
  const count = Math.max(korean.length, english?.length ?? 0)
  return Array.from({ length: count }, (_, index) => preferEnglish(korean[index] ?? '', english?.[index]))
}

function axisCopy(row: EducationAxis): EducationAxis {
  return {
    ...row,
    phrase: preferEnglish(row.phrase, row.phraseEn),
    title: preferEnglish(row.title, row.titleEn),
    body: preferEnglish(row.body, row.bodyEn),
    cards: row.cards.map((card) => ({
      ...card,
      title: preferEnglish(card.title, card.titleEn),
      subtitle: preferEnglish(card.subtitle, card.subtitleEn),
      body: preferEnglish(card.body, card.bodyEn),
      tag: preferEnglish(card.tag, card.tagEn),
    })),
    cases: row.cases.map((item) => ({
      ...item,
      place: preferEnglish(item.place, item.placeEn),
      body: preferEnglish(item.body, item.bodyEn),
    })),
    photos: row.photos.map((photo) => ({
      ...photo,
      alt: preferEnglish(photo.alt, photo.altEn),
    })),
  }
}

function headerCopy(page: ProjectPageHeader): ProjectPageHeader {
  return {
    ...page,
    heroLabel: preferEnglish(page.heroLabel, page.heroLabelEn),
    title: preferEnglish(page.title, page.titleEn),
    introTitle: preferEnglish(page.introTitle, page.introTitleEn),
    emphasis: preferEnglish(page.emphasis, page.emphasisEn),
    lead: preferEnglish(page.lead, page.leadEn),
    cards: (page.cards ?? []).map((card) => ({
      ...card,
      unit: preferEnglish(card.unit, card.unitEn),
      note: preferEnglish(card.note, card.noteEn),
      source: preferEnglish(card.source, card.sourceEn),
    })),
    flow: (page.flow ?? []).map((step) => ({
      ...step,
      name: preferEnglish(step.name, step.nameEn),
      body: preferEnglish(step.body, step.bodyEn),
    })),
    axes: (page.axes ?? []).map(axisCopy),
  }
}

function itemCopy(row: ProjectSetRecord): ProjectSetRecord {
  return {
    ...row,
    eyebrow: preferEnglish(row.eyebrow, row.eyebrowEn),
    title: preferEnglish(row.title, row.titleEn),
    period: preferEnglish(row.period, row.periodEn),
    audience: preferEnglish(row.audience, row.audienceEn),
    partner: preferEnglish(row.partner, row.partnerEn),
    paragraphs: lines(row.paragraphs, row.paragraphsEn),
    slides: row.slides.map((slide) => ({ ...slide, alt: preferEnglish(slide.alt, slide.altEn) })),
    steps: row.steps.map((step) => ({
      ...step,
      kicker: preferEnglish(step.kicker, step.kickerEn),
      title: preferEnglish(step.title, step.titleEn),
      detail: preferEnglish(step.detail, step.detailEn),
    })),
    facts: row.facts.map((fact) => ({
      ...fact,
      unit: preferEnglish(fact.unit, fact.unitEn),
      label: preferEnglish(fact.label, fact.labelEn),
    })),
    note: preferEnglish(row.note, row.noteEn),
    photos: row.photos.map((photo) => ({ ...photo, alt: preferEnglish(photo.alt, photo.altEn) })),
  }
}

/** 공개 영어 화면용. 저장된 영문이 있으면 그 문장을, 없으면 기존 영어 문장을 넣는다. */
export function applyEnglishCopy(doc: ProjectSetsDocument): ProjectSetsDocument {
  return {
    ...doc,
    pages: {
      domestic: headerCopy(doc.pages.domestic),
      overseas: headerCopy(doc.pages.overseas),
      education: headerCopy(doc.pages.education),
      volunteer: headerCopy(doc.pages.volunteer),
      research: headerCopy(doc.pages.research),
    },
    items: doc.items.map(itemCopy),
  }
}
