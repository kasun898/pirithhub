import { useMemo } from 'react'
import data from '../data/pirith.json'

export function usePirith() {
  return useMemo(() => data.filter(item => item.status === 'published'), [])
}

export function usePirithBySlug(slug) {
  return useMemo(() => data.find(item => item.slug === slug), [slug])
}

export function usePirithSections() {
  return useMemo(() => {
    const sections = [...new Set(data.map(item => item.main_section))]
    return sections
  }, [])
}

export function useFilteredPirith(query, section) {
  const all = usePirith()
  return useMemo(() => {
    let result = all
    if (section && section !== 'all') {
      result = result.filter(item => item.main_section === section)
    }
    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(item =>
        item.title_si?.toLowerCase().includes(q) ||
        item.title_pali?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.main_section?.toLowerCase().includes(q) ||
        item.slug?.toLowerCase().includes(q)
      )
    }
    return result
  }, [all, query, section])
}
