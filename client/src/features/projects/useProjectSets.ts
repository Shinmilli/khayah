import { useEffect, useMemo, useState } from 'react'
import { useLocale } from '../../i18n/LocaleContext'
import { fetchProjectSets } from '../../services/api'
import { applyEnglishCopy } from './applyEnglishCopy'
import type { ProjectSetsDocument } from './projectSetTypes'

let cache: ProjectSetsDocument | null = null
let pending: Promise<ProjectSetsDocument> | null = null

export function loadProjectSets(): Promise<ProjectSetsDocument> {
  if (cache) return Promise.resolve(cache)
  if (!pending) {
    pending = fetchProjectSets()
      .then((doc) => {
        cache = doc
        return doc
      })
      .finally(() => {
        pending = null
      })
  }
  return pending
}

export function resetProjectSetsCache() {
  cache = null
  pending = null
}

export function useProjectSets(): ProjectSetsDocument | null {
  const { locale } = useLocale()
  const [doc, setDoc] = useState<ProjectSetsDocument | null>(cache)
  useEffect(() => {
    let cancelled = false
    loadProjectSets()
      .then((next) => {
        if (!cancelled) setDoc(next)
      })
      .catch(() => {
        if (!cancelled) setDoc(null)
      })
    return () => {
      cancelled = true
    }
  }, [])
  return useMemo(() => (doc && locale === 'en' ? applyEnglishCopy(doc) : doc), [doc, locale])
}
