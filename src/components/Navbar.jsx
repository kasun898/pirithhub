import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const NAV = '#1a2240'
const GOLD = '#c9a227'
const CREAM = '#fdf8f0'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  const isHome = pathname === '/'

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 1000,
      background: scrolled || !isHome ? 'rgba(15,22,40,0.97)' : 'rgba(15,22,40,0.85)',
      backdropFilter: 'blur(10px)',
      borderBottom: `1px solid rgba(201,162,39,0.15)`,
      padding: '0.75rem 0',
      transition: 'all 0.3s ease',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}>
          <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>☸</span>
          <div>
            <div style={{ fontFamily: 'serif', fontSize: '1.25rem', fontWeight: 700, lineHeight: 1, color: CREAM }}>
              <span style={{ color: CREAM }}>Pirith</span>
              <span style={{ color: GOLD }}>Hub</span>
            </div>
            <div style={{ fontSize: '0.6rem', color: 'rgba(253,248,240,0.45)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              BUDDHA GATHA · PIRITH · DHAMMA
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="desktop-nav">
          {[
            { to: '/', label: 'මුල් පිටුව' },
            { to: '/pirith', label: 'පිරිත් & ගාථා' },
          ].map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} style={({ isActive }) => ({
              color: isActive ? GOLD : 'rgba(253,248,240,0.75)',
              textDecoration: 'none',
              fontFamily: 'var(--font-si)',
              fontSize: '0.9rem',
              fontWeight: isActive ? '600' : '400',
              borderBottom: isActive ? `2px solid ${GOLD}` : '2px solid transparent',
              paddingBottom: '2px',
              transition: 'all 0.25s',
            })}>
              {label}
            </NavLink>
          ))}
          <a href="/admin/" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
            padding: '0.45rem 1rem', borderRadius: '20px',
            background: 'rgba(201,162,39,0.15)',
            border: '1px solid rgba(201,162,39,0.3)',
            color: GOLD, fontSize: '0.82rem',
            transition: 'all 0.25s',
            fontFamily: 'var(--font-si)',
          }}>
            ⚙ Admin
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(m => !m)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'none' }}
          className="mobile-toggle"
          aria-label="Toggle menu"
        >
          <div style={{ width: 24, height: 2, background: GOLD, marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 24, height: 2, background: GOLD, marginBottom: 5, borderRadius: 2 }} />
          <div style={{ width: 24, height: 2, background: GOLD, borderRadius: 2 }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(15,22,40,0.98)',
          padding: '1rem 1.5rem 1.5rem',
          borderTop: `1px solid rgba(201,162,39,0.15)`,
          display: 'flex', flexDirection: 'column', gap: '1rem',
        }}>
          <NavLink to="/" end style={({ isActive }) => ({ color: isActive ? GOLD : CREAM, fontFamily: 'var(--font-si)', fontSize: '1.05rem' })}>
            🏠 මුල් පිටුව
          </NavLink>
          <NavLink to="/pirith" style={({ isActive }) => ({ color: isActive ? GOLD : CREAM, fontFamily: 'var(--font-si)', fontSize: '1.05rem' })}>
            ☸ පිරිත් & ගාථා
          </NavLink>
          <a href="/admin/" style={{ color: GOLD, fontFamily: 'var(--font-si)', fontSize: '1.05rem' }}>
            ⚙ Admin Panel
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
