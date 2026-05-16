import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '6rem 1.5rem', background: '#fdf8f0', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem', opacity: 0.4 }}>☸</div>
      <h1 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>404 – Page Not Found</h1>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>This page does not exist.</p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary">Home</Link>
        <Link to="/pirith" className="btn btn-secondary">All Pirith</Link>
      </div>
    </div>
  )
}
