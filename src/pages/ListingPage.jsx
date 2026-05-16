import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useFilteredPirith, usePirithSections } from '../hooks/usePirith'
import PirithCard from '../components/PirithCard'
import SearchBar from '../components/SearchBar'

const NAVY = '#1a2240'
const NAVY_DEEP = '#0f1628'
const NAVY_MID = '#243058'
const GOLD = '#c9a227'
const CREAM = '#fdf8f0'

export default function ListingPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [section, setSection] = useState(searchParams.get('section') || 'all')
  const [view, setView] = useState('list')

  const sections = usePirithSections()
  const results = useFilteredPirith(query, section)

  useEffect(() => {
    const params = {}
    if (query) params.q = query
    if (section !== 'all') params.section = section
    setSearchParams(params, { replace: true })
  }, [query, section])

  return (
    <>
      <title>පිරිත් & ගාථා – All 53 Suttas | PirithHub</title>

      {/* Page Header */}
      <div style={{
        background: `linear-gradient(155deg, ${NAVY_DEEP}, ${NAVY}, ${NAVY_MID})`,
        padding: 'clamp(3.5rem, 8vw, 5.5rem) 1.5rem 3rem',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '0.75rem', color: 'rgba(201,162,39,0.5)', letterSpacing: '0.2em', marginBottom: '1rem' }}>
          <Link to="/" style={{ color: 'rgba(201,162,39,0.6)' }}>මුල් පිටුව</Link>
          {' → '}
          <span style={{ color: 'rgba(253,248,240,0.4)' }}>පිරිත් & ගාථා</span>
        </div>
        <h1 style={{ color: CREAM, marginBottom: '0.4rem' }}>පිරිත් & ගාථා</h1>
        <p style={{ color: 'rgba(253,248,240,0.45)', marginBottom: 0 }}>
          Piruwana Poth Wahanse – 53 Suttas & Gathas
        </p>
      </div>

      {/* Sticky Search + Filter */}
      <div style={{
        background: 'white',
        borderBottom: '1px solid rgba(201,162,39,0.12)',
        padding: '1.1rem 0',
        position: 'sticky', top: 62, zIndex: 90,
        boxShadow: '0 2px 16px rgba(26,34,64,0.07)',
      }}>
        <div className="container">
          <div style={{ marginBottom: '0.85rem' }}>
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="සොයන්න – e.g. 'රතන' or 'Metta Sutta'..."
            />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setSection('all')}
                style={filterTabStyle(section === 'all')}
              >සියල්ල ({results.length})</button>
              {sections.map(s => (
                <button
                  key={s}
                  onClick={() => setSection(s)}
                  style={filterTabStyle(section === s)}
                >
                  {s}
                </button>
              ))}
            </div>
            {/* View toggle */}
            <div style={{ display: 'flex', gap: '0.3rem' }}>
              {['list', 'grid'].map(v => (
                <button key={v} onClick={() => setView(v)} style={{
                  padding: '0.35rem 0.75rem', borderRadius: 8,
                  border: '1.5px solid rgba(201,162,39,0.2)',
                  background: view === v ? NAVY : 'transparent',
                  color: view === v ? '#e8c84a' : '#718096',
                  cursor: 'pointer', fontSize: '0.82rem',
                  transition: 'all 0.2s',
                }}>
                  {v === 'list' ? '☰' : '⊞'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div style={{ background: '#f0e8d8', padding: '0.6rem 0', borderBottom: '1px solid rgba(201,162,39,0.1)' }}>
        <div className="container">
          <span style={{ fontSize: '0.78rem', color: '#718096', fontFamily: 'var(--font-si)' }}>
            {results.length} {query || section !== 'all' ? 'results found' : 'suttas & gathas'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ background: '#fdf8f0', padding: '1.5rem 0 4rem' }}>
        <div className="container">
          {results.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
              <div style={{ fontSize: '3rem', opacity: 0.3, marginBottom: '1rem' }}>☸</div>
              <h3 style={{ color: NAVY, marginBottom: '0.4rem' }}>ප්‍රතිඵල නොමැත</h3>
              <p style={{ color: '#718096' }}>Try searching in Sinhala or Pali</p>
              <button onClick={() => { setQuery(''); setSection('all') }} className="btn btn-outline" style={{ marginTop: '1rem' }}>
                Reset
              </button>
            </div>
          ) : view === 'grid' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.2rem' }}>
              {results.map(item => <PirithCard key={item.id} item={item} view="grid" />)}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {results.map(item => <PirithCard key={item.id} item={item} view="list" />)}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

function filterTabStyle(active) {
  return {
    padding: '0.38rem 0.9rem', borderRadius: 20,
    border: `1.5px solid ${active ? '#1a2240' : 'rgba(201,162,39,0.2)'}`,
    background: active ? '#1a2240' : 'transparent',
    color: active ? '#e8c84a' : '#4a5568',
    cursor: 'pointer', fontSize: '0.78rem',
    fontFamily: 'var(--font-si)',
    transition: 'all 0.2s', whiteSpace: 'nowrap',
  }
}
