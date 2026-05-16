import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePirith, usePirithSections } from '../hooks/usePirith'
import PirithCard from '../components/PirithCard'
import SearchBar from '../components/SearchBar'

const NAVY = '#1a2240'
const NAVY_DEEP = '#0f1628'
const NAVY_MID = '#243058'
const GOLD = '#c9a227'
const GOLD_LIGHT = '#e8c84a'
const CREAM = '#fdf8f0'

const SECTION_ICONS = {
  'පිරිත් පේ කිරීම': '🙏',
  'මහ පිරිත': '📿',
  'පළමු වෙනි බණවාර': '☸',
  'දෙ වෙනි බණවාර': '🪷',
  'දම්සක් දෙසුම': '☯',
  'අතිරේක දේශනා': '📖',
  'හමාර දේශනා': '🌸',
  'උපග්‍රන්ථය': '💎',
}

export default function HomePage() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const allPirith = usePirith()
  const sections = usePirithSections()
  const featured = allPirith.filter(p =>
    ['ratana-sutta', 'jayamangala-gatha', 'maha-mangala-sutta', 'karaniya-metta-sutta', 'saranagamanaya', 'dhammacakkappavattana-sutta'].includes(p.slug)
  )

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/pirith?q=${encodeURIComponent(query)}`)
  }

  return (
    <>
      {/* ── SEO ── */}
      <title>PirithHub – Buddhist Pirith & Gatha in Sinhala | pirithhub.online</title>

      {/* ── HERO ── */}
      <section style={{
        background: `linear-gradient(155deg, ${NAVY_DEEP} 0%, ${NAVY} 50%, ${NAVY_MID} 100%)`,
        padding: 'clamp(4rem, 10vw, 7rem) 1.5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative rings */}
        {[400, 600, 800].map((s, i) => (
          <div key={i} style={{
            position: 'absolute', top: '50%', left: '50%',
            width: s, height: s, borderRadius: '50%',
            border: '1px solid rgba(201,162,39,0.07)',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }} />
        ))}

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 20px rgba(201,162,39,0.4))' }}>☸</div>
          <div style={{ fontSize: '0.82rem', color: 'rgba(253,248,240,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            නමො තස්ස භගවතො අරහතො සම්මා සම්බුද්ධස්ස
          </div>
          <h1 style={{
            fontFamily: 'serif', color: CREAM, marginBottom: '0.5rem',
            fontSize: 'clamp(2.2rem, 7vw, 4rem)', fontWeight: 700, lineHeight: 1.1,
          }}>
            <span style={{ color: CREAM }}>Pirith</span>
            <span style={{ color: GOLD }}>Hub</span>
          </h1>
          <p style={{ color: GOLD, letterSpacing: '0.2em', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            BUDDHA GATHA • PIRITH • DHAMMA
          </p>
          <p style={{ color: 'rgba(253,248,240,0.55)', fontSize: '1rem', marginBottom: '2.5rem' }}>
            සිංහල බෞද්ධ පිරිත් හා ගාථා – කියවන්න, PDF බාගන්න, MP3 ශ්‍රවණය කරන්න
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} style={{ maxWidth: 560, margin: '0 auto 2rem' }}>
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="රතන සූත්‍රය, Metta Sutta, ජය මංගල..."
            />
          </form>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/pirith" className="btn btn-primary btn-lg">
              📖 සියලු පිරිත් & ගාථා
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div style={{ background: NAVY, padding: '1.2rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(1.5rem, 5vw, 3.5rem)', flexWrap: 'wrap', alignItems: 'center' }}>
            {[
              { n: '53', l: 'සූත්‍ර හා ගාථා' },
              { n: 'PDF', l: 'Download කරන්න' },
              { n: 'MP3', l: 'ශ්‍රවණය කරන්න' },
              { n: 'Free', l: 'සම්පූර්ණයෙන් නොමිලේ' },
            ].map(({ n, l }) => (
              <div key={n} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'serif', fontSize: '1.5rem', color: GOLD, fontWeight: 700, lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(253,248,240,0.4)', letterSpacing: '0.05em', marginTop: '0.2rem' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SECTIONS CATEGORY ── */}
      <section className="section" style={{ background: '#f0e8d8' }}>
        <div className="container">
          <div className="section-header">
            <div className="ornament">✦ ✦ ✦</div>
            <h2>ප්‍රධාන කොටස්</h2>
            <p>Main Sections from Piruwana Poth Wahanse</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {sections.map(section => {
              const count = allPirith.filter(p => p.main_section === section).length
              return (
                <Link
                  key={section}
                  to={`/pirith?section=${encodeURIComponent(section)}`}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '1rem 1.25rem',
                    background: 'white',
                    borderRadius: 12,
                    border: '1px solid rgba(201,162,39,0.15)',
                    textDecoration: 'none',
                    transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(201,162,39,0.15)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{SECTION_ICONS[section] || '☸'}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-si)', fontSize: '0.88rem', fontWeight: 600, color: NAVY }}>{section}</div>
                    <div style={{ fontSize: '0.72rem', color: GOLD }}>{count} items</div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURED PIRITH ── */}
      <section className="section" style={{ background: '#fdf8f0' }}>
        <div className="container">
          <div className="section-header">
            <div className="ornament">✦ ✦ ✦</div>
            <h2>ප්‍රසිද්ධ පිරිත් & ගාථා</h2>
            <p>Featured Pirith & Gatha</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.2rem', marginBottom: '2rem' }}>
            {featured.map(item => <PirithCard key={item.id} item={item} />)}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link to="/pirith" className="btn btn-secondary btn-lg">
              සියල්ල බලන්න – View All 53 →
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW TO USE ── */}
      <section className="section" style={{ background: NAVY }}>
        <div className="container">
          <div className="section-header">
            <div className="ornament" style={{ color: GOLD }}>✦ ✦ ✦</div>
            <h2 style={{ color: CREAM }}>PirithHub භාවිතා කරන ආකාරය</h2>
            <p style={{ color: 'rgba(253,248,240,0.45)' }}>How to use PirithHub</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.2rem' }}>
            {[
              { icon: '🔍', si: 'සොයන්න', en: 'Search by Sinhala or Pali name' },
              { icon: '📖', si: 'කියවන්න', en: 'Read full Pali text with Sinhala meaning' },
              { icon: '🎵', si: 'ශ්‍රවණය', en: 'Listen to MP3 chanting audio' },
              { icon: '⬇️', si: 'බාගන්න', en: 'Download PDF for free' },
            ].map(({ icon, si, en }) => (
              <div key={si} style={{
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,162,39,0.15)',
                borderRadius: 16, padding: '1.75rem 1.25rem', textAlign: 'center',
              }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '0.75rem' }}>{icon}</div>
                <h3 style={{ color: CREAM, fontSize: '1.05rem', marginBottom: '0.4rem' }}>{si}</h3>
                <p style={{ color: 'rgba(253,248,240,0.45)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 0 }}>{en}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTICE ── */}
      <section style={{ background: '#fdf8f0', padding: '2rem 0' }}>
        <div className="container-sm">
          <div className="alert alert-info" style={{ textAlign: 'center', fontSize: '0.92rem' }}>
            <strong>⚠ සටහන:</strong> මෙහි ඇති පාලි ගාථා සහ සිංහල අදහස් <strong>පිරිවාන පොත් වහන්සේ</strong> (Piruwana Poth Wahanse, Mahamevnawa 2008) ඇසුරෙන් ගෙන ඇත.
            ප්‍රකාශනයට පෙර විශ්වාසදායක ස්ථාවරයකින් සත්‍යාපනය කරගන්න.
          </div>
        </div>
      </section>
    </>
  )
}
