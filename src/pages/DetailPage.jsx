import { useParams, Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { usePirithBySlug, usePirith } from '../hooks/usePirith'

const NAVY = '#1a2240'
const NAVY_DEEP = '#0f1628'
const NAVY_MID = '#243058'
const GOLD = '#c9a227'
const GOLD_LIGHT = '#e8c84a'
const CREAM = '#fdf8f0'

export default function DetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const item = usePirithBySlug(slug)
  const allPirith = usePirith()
  const [fontSize, setFontSize] = useState('normal')
  const [viewMode, setViewMode] = useState('both') // both | pali | sinhala

  if (!item) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 1.5rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>☸</div>
        <h2>සොයාගත නොහැකිය</h2>
        <p style={{ color: '#718096', marginBottom: '1.5rem' }}>This page was not found.</p>
        <Link to="/pirith" className="btn btn-primary">← Back to all Pirith</Link>
      </div>
    )
  }

  // Related: same section, different item
  const related = allPirith
    .filter(p => p.main_section === item.main_section && p.slug !== item.slug)
    .slice(0, 4)

  // Navigate prev / next
  const currentIndex = allPirith.findIndex(p => p.slug === slug)
  const prev = allPirith[currentIndex - 1]
  const next = allPirith[currentIndex + 1]

  const fSize = { small: '0.95rem', normal: '1.1rem', large: '1.3rem', xlarge: '1.55rem' }
  const fSizeSi = { small: '0.9rem', normal: '1rem', large: '1.2rem', xlarge: '1.4rem' }

  const textLines = (text) => text?.split('\n').map((line, i) => (
    <span key={i}>{line}{i < text.split('\n').length - 1 ? <br /> : null}</span>
  ))

  return (
    <>
      <title>{item.seo_title || `${item.title_si} | PirithHub`}</title>
      <meta name="description" content={item.meta_description} />

      {/* ── HEADER ── */}
      <div style={{
        background: `linear-gradient(155deg, ${NAVY_DEEP}, ${NAVY}, ${NAVY_MID})`,
        padding: 'clamp(3.5rem, 8vw, 5.5rem) 1.5rem 3rem',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(201,162,39,0.08), transparent 60%)', pointerEvents: 'none' }} />

        <div className="container-sm" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          {/* Breadcrumb */}
          <div style={{ fontSize: '0.75rem', color: 'rgba(201,162,39,0.5)', letterSpacing: '0.15em', marginBottom: '1.5rem' }}>
            <Link to="/" style={{ color: 'rgba(201,162,39,0.6)' }}>Home</Link>
            {' → '}
            <Link to="/pirith" style={{ color: 'rgba(201,162,39,0.6)' }}>Pirith & Gatha</Link>
            {' → '}
            <span style={{ color: 'rgba(253,248,240,0.4)' }}>{item.title_si}</span>
          </div>

          <div style={{ fontSize: '0.75rem', color: GOLD, letterSpacing: '0.1em', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
            {item.main_section} · #{item.subsection_number}
          </div>

          <h1 style={{ color: CREAM, marginBottom: '0.4rem', fontSize: 'clamp(1.8rem, 6vw, 3rem)' }}>
            {item.title_si}
          </h1>
          <p style={{ color: GOLD, fontStyle: 'italic', fontSize: '1.05rem', marginBottom: '1rem' }}>
            {item.title_pali}
          </p>
          <p style={{ color: 'rgba(253,248,240,0.5)', fontSize: '0.92rem', maxWidth: 580, margin: '0 auto 1.5rem' }}>
            {item.description}
          </p>

          {/* Meta tags */}
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>{item.main_section}</span>
            <span style={{ padding: '0.25rem 0.7rem', background: 'rgba(253,248,240,0.08)', border: '1px solid rgba(253,248,240,0.15)', borderRadius: 20, fontSize: '0.72rem', color: 'rgba(253,248,240,0.5)' }}>
              📄 p.{item.original_page}
            </span>
            {item.pdf_url && <span style={{ padding: '0.25rem 0.7rem', background: 'rgba(229,62,62,0.15)', border: '1px solid rgba(229,62,62,0.3)', borderRadius: 20, fontSize: '0.72rem', color: '#fc8181' }}>PDF ✓</span>}
            {item.mp3_url && <span style={{ padding: '0.25rem 0.7rem', background: 'rgba(56,161,105,0.15)', border: '1px solid rgba(56,161,105,0.3)', borderRadius: 20, fontSize: '0.72rem', color: '#68d391' }}>MP3 ✓</span>}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {item.pdf_url ? (
              <a href={item.pdf_url} target="_blank" rel="noopener" className="btn btn-pdf">
                📄 PDF Download කරන්න
              </a>
            ) : (
              <span className="btn btn-pdf" style={{ opacity: 0.4, cursor: 'not-allowed' }}>📄 PDF Soon</span>
            )}
            {item.mp3_url ? (
              <a href={item.mp3_url} target="_blank" rel="noopener" className="btn btn-mp3">
                🎵 MP3 ශ්‍රවණය
              </a>
            ) : (
              <span className="btn btn-mp3" style={{ opacity: 0.4, cursor: 'not-allowed' }}>🎵 MP3 Soon</span>
            )}
          </div>
        </div>
      </div>

      {/* ── READING TOOLBAR ── */}
      <div style={{
        background: 'white', borderBottom: '1px solid rgba(201,162,39,0.12)',
        padding: '0.75rem 0', position: 'sticky', top: 62, zIndex: 90,
        boxShadow: '0 2px 12px rgba(26,34,64,0.07)',
      }}>
        <div className="container-sm" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* View mode */}
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {[
              { v: 'both', l: 'පාලි + සිංහල' },
              { v: 'pali', l: 'පාලි' },
              { v: 'sinhala', l: 'සිංහල' },
            ].map(({ v, l }) => (
              <button key={v} onClick={() => setViewMode(v)} style={{
                padding: '0.35rem 0.85rem', borderRadius: 20,
                border: `1.5px solid ${viewMode === v ? NAVY : 'rgba(201,162,39,0.2)'}`,
                background: viewMode === v ? NAVY : 'transparent',
                color: viewMode === v ? GOLD_LIGHT : '#4a5568',
                cursor: 'pointer', fontSize: '0.78rem',
                fontFamily: 'var(--font-si)', transition: 'all 0.2s',
              }}>{l}</button>
            ))}
          </div>
          {/* Font size */}
          <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: '#718096', marginRight: '0.2rem' }}>A</span>
            {['small', 'normal', 'large', 'xlarge'].map(s => (
              <button key={s} onClick={() => setFontSize(s)} style={{
                width: 30, height: 30, borderRadius: '50%',
                border: `1.5px solid ${fontSize === s ? GOLD : 'rgba(201,162,39,0.2)'}`,
                background: fontSize === s ? GOLD : 'transparent',
                cursor: 'pointer', fontSize: s === 'small' ? '0.7rem' : s === 'normal' ? '0.82rem' : s === 'large' ? '0.95rem' : '1.05rem',
                color: fontSize === s ? NAVY : '#4a5568', transition: 'all 0.2s',
              }}>A</button>
            ))}
          </div>
        </div>
      </div>

      {/* ── CHANT CONTENT ── */}
      <div style={{ background: '#fdf8f0', padding: '2.5rem 0 1.5rem' }}>
        <div className="container-sm">

          {(viewMode === 'both' || viewMode === 'pali') && item.chant_text && (
            <div style={{
              background: NAVY_DEEP, borderRadius: 16, padding: 'clamp(1.5rem, 4vw, 2.5rem)',
              borderLeft: `4px solid ${GOLD}`, marginBottom: '1.5rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.2rem' }}>
                <span style={{ fontSize: '0.72rem', color: GOLD, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  📿 පාලි ගාථා පාඨය
                </span>
              </div>
              <div style={{
                fontFamily: "'Noto Serif Sinhala', serif",
                fontSize: fSize[fontSize],
                lineHeight: 2.4,
                color: CREAM,
                fontStyle: 'italic',
                whiteSpace: 'pre-line',
              }}>
                {item.chant_text}
              </div>
            </div>
          )}

          {(viewMode === 'both' || viewMode === 'sinhala') && item.meaning_si && (
            <div style={{
              background: 'rgba(253,248,240,0.7)', borderRadius: 16, padding: 'clamp(1.5rem, 4vw, 2.5rem)',
              borderLeft: `4px solid rgba(201,162,39,0.4)`, marginBottom: '1.5rem',
              border: '1px solid rgba(201,162,39,0.15)',
            }}>
              <div style={{ fontSize: '0.72rem', color: GOLD, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '1.2rem' }}>
                📖 සිංහල අදහස
              </div>
              <div style={{
                fontFamily: 'var(--font-si)',
                fontSize: fSizeSi[fontSize],
                lineHeight: 2.2,
                color: NAVY,
                whiteSpace: 'pre-line',
              }}>
                {item.meaning_si}
              </div>
            </div>
          )}

          {/* Source note */}
          <div className="alert alert-info" style={{ fontSize: '0.85rem' }}>
            <strong>📚 මූලාශ්‍රය:</strong> පිරිවාන පොත් වහන්සේ – මහමේවනාවේ පාලි-සිංහල සංස්කරණය (2008) · පිටුව {item.original_page}
          </div>
        </div>
      </div>

      {/* ── DOWNLOAD SECTION ── */}
      <div style={{ background: '#f0e8d8', padding: '2.5rem 0' }}>
        <div className="container-sm">
          <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', fontSize: '1.3rem' }}>
            Download {item.title_si}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {/* PDF */}
            <div style={{ background: 'white', borderRadius: 16, padding: '1.75rem', textAlign: 'center', border: '1px solid rgba(201,162,39,0.15)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📄</div>
              <div style={{ fontFamily: 'var(--font-si)', fontSize: '1rem', fontWeight: 600, color: NAVY, marginBottom: '0.4rem' }}>PDF Download</div>
              <div style={{ fontSize: '0.82rem', color: '#718096', marginBottom: '1.2rem' }}>
                පාලි + සිංහල · Print-ready
              </div>
              {item.pdf_url ? (
                <a href={item.pdf_url} target="_blank" rel="noopener" className="btn btn-pdf" style={{ width: '100%', justifyContent: 'center' }}>
                  Download PDF
                </a>
              ) : (
                <div style={{ fontSize: '0.8rem', color: '#a0aec0', padding: '0.5rem', borderRadius: 8, background: '#f7fafc', border: '1px dashed #e2e8f0' }}>
                  PDF link not yet available. Admin panel → add PDF URL.
                </div>
              )}
            </div>
            {/* MP3 */}
            <div style={{ background: 'white', borderRadius: 16, padding: '1.75rem', textAlign: 'center', border: '1px solid rgba(201,162,39,0.15)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🎵</div>
              <div style={{ fontFamily: 'var(--font-si)', fontSize: '1rem', fontWeight: 600, color: NAVY, marginBottom: '0.4rem' }}>MP3 Audio</div>
              <div style={{ fontSize: '0.82rem', color: '#718096', marginBottom: '1.2rem' }}>
                Traditional chanting · High quality
              </div>
              {item.mp3_url ? (
                <div>
                  <audio controls style={{ width: '100%', marginBottom: '0.75rem' }}>
                    <source src={item.mp3_url} type="audio/mpeg" />
                  </audio>
                  <a href={item.mp3_url} target="_blank" rel="noopener" className="btn btn-mp3" style={{ width: '100%', justifyContent: 'center' }}>
                    Download MP3
                  </a>
                </div>
              ) : (
                <div style={{ fontSize: '0.8rem', color: '#a0aec0', padding: '0.5rem', borderRadius: 8, background: '#f7fafc', border: '1px dashed #e2e8f0' }}>
                  MP3 link not yet available. Admin panel → add MP3 URL.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── PREV / NEXT ── */}
      <div style={{ background: 'white', padding: '1.5rem 0', borderTop: '1px solid rgba(201,162,39,0.12)' }}>
        <div className="container-sm" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
          {prev ? (
            <Link to={`/pirith/${prev.slug}`} style={{ textDecoration: 'none', flex: 1, minWidth: 180 }}>
              <div style={{ background: '#fdf8f0', borderRadius: 12, padding: '1rem', border: '1px solid rgba(201,162,39,0.15)', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(201,162,39,0.1)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                <div style={{ fontSize: '0.72rem', color: '#718096', marginBottom: '0.3rem' }}>← Previous</div>
                <div style={{ fontFamily: 'var(--font-si)', color: NAVY, fontWeight: 600, fontSize: '0.95rem' }}>{prev.title_si}</div>
                <div style={{ fontSize: '0.78rem', color: GOLD, fontStyle: 'italic' }}>{prev.title_pali}</div>
              </div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
          {next ? (
            <Link to={`/pirith/${next.slug}`} style={{ textDecoration: 'none', flex: 1, minWidth: 180, textAlign: 'right' }}>
              <div style={{ background: '#fdf8f0', borderRadius: 12, padding: '1rem', border: '1px solid rgba(201,162,39,0.15)', transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(201,162,39,0.1)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                <div style={{ fontSize: '0.72rem', color: '#718096', marginBottom: '0.3rem' }}>Next →</div>
                <div style={{ fontFamily: 'var(--font-si)', color: NAVY, fontWeight: 600, fontSize: '0.95rem' }}>{next.title_si}</div>
                <div style={{ fontSize: '0.78rem', color: GOLD, fontStyle: 'italic' }}>{next.title_pali}</div>
              </div>
            </Link>
          ) : <div style={{ flex: 1 }} />}
        </div>
      </div>

      {/* ── RELATED ── */}
      {related.length > 0 && (
        <div style={{ background: '#fdf8f0', padding: '2.5rem 0 3rem' }}>
          <div className="container-sm">
            <h3 style={{ marginBottom: '1.2rem', fontSize: '1.15rem' }}>
              {item.main_section} – Related
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem' }}>
              {related.map(r => (
                <Link key={r.slug} to={`/pirith/${r.slug}`} style={{
                  display: 'flex', alignItems: 'center', gap: '0.7rem',
                  padding: '0.9rem 1rem', background: 'white', borderRadius: 10,
                  border: '1px solid rgba(201,162,39,0.12)', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,34,64,0.08)'}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
                >
                  <span style={{ fontSize: '1.3rem' }}>☸</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-si)', fontSize: '0.88rem', color: NAVY, fontWeight: 600 }}>{r.title_si}</div>
                    <div style={{ fontSize: '0.72rem', color: GOLD, fontStyle: 'italic' }}>{r.title_pali}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
