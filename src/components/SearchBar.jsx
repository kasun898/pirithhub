export default function SearchBar({ value, onChange, placeholder = 'සොයන්න...' }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      background: 'white', border: '2px solid rgba(201,162,39,0.3)',
      borderRadius: '50px', padding: '0.75rem 1.25rem',
      boxShadow: '0 2px 12px rgba(26,34,64,0.06)',
      transition: 'border-color 0.25s, box-shadow 0.25s',
    }}
      onFocus={e => { e.currentTarget.style.borderColor = '#c9a227'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(201,162,39,0.1)' }}
      onBlur={e => { e.currentTarget.style.borderColor = 'rgba(201,162,39,0.3)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(26,34,64,0.06)' }}
    >
      <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>🔍</span>
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1, border: 'none', outline: 'none',
          fontFamily: 'var(--font-si)', fontSize: '1rem',
          color: '#1a2240', background: 'transparent',
          minWidth: 0,
        }}
      />
      {value && (
        <button onClick={() => onChange('')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#a0aec0', fontSize: '1rem', padding: '0 0.2rem',
        }}>✕</button>
      )}
    </div>
  )
}
