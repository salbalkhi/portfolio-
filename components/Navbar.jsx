// Navbar Component
const Navbar = ({ activeSection, onNav }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = [
    { id: 'home', label: 'الرئيسية' },
    { id: 'about', label: 'نبذة' },
    { id: 'projects', label: 'الأعمال' },
    { id: 'services', label: 'الخدمات' },
    { id: 'blog', label: 'المقالات' },
    { id: 'contact', label: 'تواصل' },
  ];

  const navStyle = {
    position: 'fixed', top: 0, right: 0, left: 0, zIndex: 100,
    transition: 'all 0.4s ease',
    background: scrolled ? 'rgba(7,11,20,0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
    padding: '0 2rem',
  };

  return (
    <nav style={navStyle}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 20, letterSpacing: '0.02em' }}>
          <span style={{ color: '#f0f4ff' }}>صالح</span>
          <span style={{ color: 'var(--cyan)', marginRight: 4 }}>البلخي</span>
        </div>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }} className="desktop-nav">
          {links.map(l => (
            <button key={l.id} onClick={() => onNav(l.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'Cairo, sans-serif', fontSize: 14, fontWeight: 500,
                color: activeSection === l.id ? 'var(--cyan)' : 'rgba(240,244,255,0.7)',
                padding: '8px 14px', borderRadius: 8,
                transition: 'all 0.2s',
                position: 'relative',
              }}
              onMouseEnter={e => e.target.style.color = '#f0f4ff'}
              onMouseLeave={e => e.target.style.color = activeSection === l.id ? 'var(--cyan)' : 'rgba(240,244,255,0.7)'}
            >
              {l.label}
              {activeSection === l.id && (
                <div style={{ position: 'absolute', bottom: 2, left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: '50%', background: 'var(--cyan)' }} />
              )}
            </button>
          ))}
          <button onClick={() => onNav('contact')} style={{
            fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 13,
            background: 'var(--cyan)', color: '#070b14', border: 'none',
            padding: '10px 22px', borderRadius: 10, cursor: 'pointer',
            marginRight: 8, transition: 'all 0.2s',
            boxShadow: '0 0 20px rgba(34,211,238,0.25)',
          }}
            onMouseEnter={e => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 4px 24px rgba(34,211,238,0.4)'; }}
            onMouseLeave={e => { e.target.style.transform = ''; e.target.style.boxShadow = '0 0 20px rgba(34,211,238,0.25)'; }}
          >تواصل معي</button>
        </div>

        {/* Mobile menu button */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 8, display: 'none' }}>
          <div style={{ width: 22, height: 2, background: '#f0f4ff', marginBottom: 5, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
          <div style={{ width: 22, height: 2, background: '#f0f4ff', marginBottom: 5, opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }} />
          <div style={{ width: 22, height: 2, background: '#f0f4ff', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(7,11,20,0.98)', backdropFilter: 'blur(20px)',
          padding: '1rem 2rem 2rem', borderTop: '1px solid rgba(255,255,255,0.06)',
        }} className="mobile-menu">
          {links.map(l => (
            <button key={l.id} onClick={() => { onNav(l.id); setMenuOpen(false); }}
              style={{
                display: 'block', width: '100%', background: 'none', border: 'none',
                fontFamily: 'Cairo, sans-serif', fontSize: 16, fontWeight: 600,
                color: activeSection === l.id ? 'var(--cyan)' : 'rgba(240,244,255,0.8)',
                padding: '14px 0', cursor: 'pointer', textAlign: 'right',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
              }}>{l.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
};

Object.assign(window, { Navbar });
