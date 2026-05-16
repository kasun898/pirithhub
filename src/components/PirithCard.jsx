import { Link } from 'react-router-dom'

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

export default function PirithCard({ item, view = 'grid' }) {
  const icon = SECTION_ICONS[item.main_section] || '☸'
  const hasPdf = !!item.pdf_url
  const hasMp3 = !!item.mp3_url

  if (view === 'list') {
    return (
      <div style={{
        background: 'white',
        borderRadius: 12,
        border: '1px solid rgba(201,162,39,0.15)',
        padding: '1.2rem 1.5rem',
        display: 'grid',
        gridTemplateColumns: '40px 1fr auto',
        alignItems: 'center',
        gap: '1rem',
        transition: 'all 0.25s',
      }}
        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(201,162,39,0.15)'; e.currentTarget.style.borderColor = 'rgba(201,162,39,0.35)' }}
        onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(201,162,39,0.15)' }}
      >
        <div style={{ textAlign: 'center', fontSize: '0.7rem', color: '#c9a227', fontWeight: 700 }}>
          {String(item.subsection_number).padStart(2, '0')}
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#1a2240' }}>{item.title_si}</h3>
            <span style={{ fontSize: '0.82rem', color: '#c9a227', fontStyle: 'italic' }}>{item.title_pali}</span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>{item.main_section}</span>
            <span style={{ fontSize: '0.75rem', color: '#718096' }}>පිටුව {item.original_page}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
          <Link to={`/pirith/${item.slug}`} className="btn btn-read btn-sm">කියවන්න</Link>
          {hasPdf && <a href={item.pdf_url} target="_blank" rel="noopener" className="btn btn-pdf btn-sm">PDF</a>}
          {hasMp3 && <a href={item.mp3_url} target="_blank" rel="noopener" className="btn btn-mp3 btn-sm">MP3</a>}
        </div>
      </div>
    )
  }

  return (
    <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
        <span style={{ fontSize: '0.7rem', color: '#c9a227', fontWeight: 700, opacity: 0.6 }}>
          #{item.subsection_number}
        </span>
      </div>
      <div>
        <h3 style={{ fontSize: '1.05rem', color: '#1a2240', marginBottom: '0.2rem' }}>{item.title_si}</h3>
        <p style={{ fontSize: '0.82rem', color: '#c9a227', fontStyle: 'italic', marginBottom: '0.5rem' }}>{item.title_pali}</p>
        <p style={{ fontSize: '0.88rem', color: '#4a5568', lineHeight: 1.6, marginBottom: 0 }}>
          {item.description?.slice(0, 90)}{item.description?.length > 90 ? '...' : ''}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: 'auto' }}>
        <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>{item.main_section}</span>
        <span style={{ fontSize: '0.72rem', color: '#718096', padding: '0.25rem 0.5rem' }}>p.{item.original_page}</span>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Link to={`/pirith/${item.slug}`} className="btn btn-read btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
          📖 කියවන්න
        </Link>
        {hasPdf && (
          <a href={item.pdf_url} target="_blank" rel="noopener" className="btn btn-pdf btn-sm">
            📄 PDF
          </a>
        )}
        {hasMp3 && (
          <a href={item.mp3_url} target="_blank" rel="noopener" className="btn btn-mp3 btn-sm">
            🎵 MP3
          </a>
        )}
      </div>
    </div>
  )
}
