import { Link } from 'react-router-dom'

const NAV = '#0f1628'
const GOLD = '#c9a227'
const CREAM = '#fdf8f0'

export default function Footer() {
  return (
    <footer style={{ background: NAV, borderTop: '1px solid rgba(201,162,39,0.15)', paddingTop: '2.5rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', paddingBottom: '2rem' }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '1.5rem' }}>☸</span>
              <span style={{ fontFamily: 'serif', fontSize: '1.15rem', fontWeight: 700 }}>
                <span style={{ color: CREAM }}>Pirith</span>
                <span style={{ color: GOLD }}>Hub</span>
              </span>
            </div>
            <p style={{ color: 'rgba(253,248,240,0.45)', fontSize: '0.85rem', lineHeight: 1.8 }}>
              Buddha Gatha • Pirith • Dhamma<br />
              Inspiring Minds • Calming Hearts
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color: GOLD, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { to: '/', label: 'මුල් පිටුව' },
                { to: '/pirith', label: 'පිරිත් & ගාථා' },
                { href: '/admin/', label: 'Admin Panel' },
              ].map(({ to, href, label }) => (
                <li key={label}>
                  {to ? (
                    <Link to={to} style={{ color: 'rgba(253,248,240,0.5)', fontSize: '0.9rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = GOLD}
                      onMouseLeave={e => e.target.style.color = 'rgba(253,248,240,0.5)'}
                    >{label}</Link>
                  ) : (
                    <a href={href} style={{ color: 'rgba(253,248,240,0.5)', fontSize: '0.9rem' }}>{label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Popular */}
          <div>
            <h4 style={{ color: GOLD, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              ප්‍රසිද්ධ පිරිත්
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { slug: 'ratana-sutta', label: 'රතන සූත්‍රය' },
                { slug: 'karaniya-metta-sutta', label: 'කරණීයමෙත්ත සූත්‍රය' },
                { slug: 'maha-mangala-sutta', label: 'මහා මංගල සූත්‍රය' },
                { slug: 'jayamangala-gatha', label: 'ජය මංගල ගාථා' },
              ].map(({ slug, label }) => (
                <li key={slug}>
                  <Link to={`/pirith/${slug}`} style={{ color: 'rgba(253,248,240,0.5)', fontSize: '0.9rem', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = GOLD}
                    onMouseLeave={e => e.target.style.color = 'rgba(253,248,240,0.5)'}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid rgba(201,162,39,0.1)', padding: '1.2rem 0', textAlign: 'center' }}>
          <p style={{ fontSize: '0.78rem', color: 'rgba(253,248,240,0.25)', marginBottom: '0.3rem' }}>
            © 2025 PirithHub.online – සියලු හිමිකම් ඇවිරිණි
          </p>
          <p style={{ fontSize: '0.82rem', color: 'rgba(201,162,39,0.4)', fontStyle: 'italic' }}>
            සබ්බේ සත්තා සුඛිතා හොන්තු ✦ May all beings be happy
          </p>
        </div>
      </div>
    </footer>
  )
}
