// Hero Section
const Hero = ({ onNav }) => {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const roles = ['مهندس برمجيات', 'باحث أكاديمي', 'مصمم UX', 'مستشار تقني', 'كاتب ومؤلف'];
  const [roleIdx, setRoleIdx] = React.useState(0);
  const [roleVisible, setRoleVisible] = React.useState(true);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setRoleVisible(false);
      setTimeout(() => {
        setRoleIdx(i => (i + 1) % roles.length);
        setRoleVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" data-screen-label="01 Hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden', paddingTop: 72,
    }}>
      {/* Background elements */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse 80% 60% at 60% 40%, rgba(34,211,238,0.06) 0%, transparent 70%), radial-gradient(ellipse 60% 80% at 10% 80%, rgba(180,138,255,0.05) 0%, transparent 60%)',
      }} />
      <div style={{
        position: 'absolute', top: '20%', left: '5%', width: 400, height: 400,
        borderRadius: '50%', border: '1px solid rgba(34,211,238,0.08)',
        animation: 'pulse-ring 4s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', top: '20%', left: '5%', width: 280, height: 280,
        borderRadius: '50%', border: '1px solid rgba(34,211,238,0.05)',
        margin: '60px',
        animation: 'pulse-ring 4s ease-in-out infinite 0.5s',
      }} />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '4rem 2rem', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'center' }} className="hero-grid">

          {/* Text Content */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(30px)', transition: 'all 0.8s ease' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.2)',
              borderRadius: 100, padding: '6px 16px', marginBottom: 28,
            }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', animation: 'blink 2s infinite' }} />
              <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'var(--cyan)', fontWeight: 600 }}>متاح للمشاريع الجديدة</span>
            </div>

            <h1 style={{
              fontFamily: 'Cairo, sans-serif', fontWeight: 900,
              fontSize: 'clamp(2.6rem, 5vw, 4.2rem)', lineHeight: 1.15,
              color: '#f0f4ff', marginBottom: 16, letterSpacing: '-0.02em',
            }}>
              مرحباً، أنا<br />
              <span style={{
                background: 'linear-gradient(135deg, #f0f4ff 30%, var(--cyan))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>صالح البلخي</span>
            </h1>

            <div style={{ height: 44, marginBottom: 20, display: 'flex', alignItems: 'center' }}>
              <span style={{
                fontFamily: 'Cairo, sans-serif', fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                fontWeight: 600, color: 'var(--cyan)',
                opacity: roleVisible ? 1 : 0,
                transform: roleVisible ? 'translateY(0)' : 'translateY(10px)',
                transition: 'all 0.4s ease',
                display: 'inline-block',
              }}>{roles[roleIdx]}</span>
            </div>

            <p style={{
              fontFamily: 'Cairo, sans-serif', fontSize: 16, lineHeight: 1.9,
              color: 'rgba(240,244,255,0.6)', maxWidth: 520, marginBottom: 40,
            }}>
              أجمع بين عمق البحث الأكاديمي وحِدّة الممارسة التقنية لبناء حلول برمجية مؤثرة.
              أساعد الأفراد والمؤسسات على تحويل أفكارهم إلى منتجات رقمية استثنائية.
            </p>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <button onClick={() => onNav('projects')} style={{
                fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 15,
                background: 'var(--cyan)', color: '#070b14',
                border: 'none', padding: '14px 32px', borderRadius: 12, cursor: 'pointer',
                transition: 'all 0.25s', boxShadow: '0 0 30px rgba(34,211,238,0.3)',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(34,211,238,0.45)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 0 30px rgba(34,211,238,0.3)'; }}
              >شاهد أعمالي</button>

              <button onClick={() => onNav('contact')} style={{
                fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 15,
                background: 'transparent', color: '#f0f4ff',
                border: '1.5px solid rgba(240,244,255,0.2)', padding: '14px 32px', borderRadius: 12, cursor: 'pointer',
                transition: 'all 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(240,244,255,0.5)'; e.currentTarget.style.background = 'rgba(240,244,255,0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,244,255,0.2)'; e.currentTarget.style.background = 'transparent'; }}
              >تواصل معي</button>

              <a href="#" style={{
                fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 15,
                color: 'var(--gold)', textDecoration: 'none',
                display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px',
                border: '1.5px solid rgba(251,191,36,0.2)', borderRadius: 12,
                transition: 'all 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(251,191,36,0.4)'; e.currentTarget.style.background = 'rgba(251,191,36,0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(251,191,36,0.2)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                السيرة الذاتية
              </a>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 12, marginTop: 40, alignItems: 'center' }}>
              <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.35)', marginLeft: 8 }}>تابعني</span>
              {[
                { icon: 'in', label: 'LinkedIn', href: '#' },
                { icon: 'gh', label: 'GitHub', href: '#' },
                { icon: 'tw', label: 'Twitter', href: '#' },
              ].map(s => (
                <a key={s.icon} href={s.href} style={{
                  width: 40, height: 40, borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(240,244,255,0.5)', textDecoration: 'none',
                  fontFamily: 'monospace', fontSize: 11, fontWeight: 700,
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; e.currentTarget.style.background = 'rgba(34,211,238,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(240,244,255,0.5)'; e.currentTarget.style.background = 'transparent'; }}
                >{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Avatar / Visual */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateX(-30px)', transition: 'all 1s ease 0.3s', position: 'relative' }} className="hero-visual">
            <div style={{
              width: 300, height: 300, borderRadius: '40% 60% 55% 45% / 45% 50% 50% 55%',
              background: 'linear-gradient(135deg, rgba(34,211,238,0.15) 0%, rgba(139,92,246,0.1) 100%)',
              border: '1.5px solid rgba(34,211,238,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', animation: 'float 6s ease-in-out infinite',
            }}>
              {/* Placeholder avatar */}
              <div style={{
                width: 200, height: 200, borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(34,211,238,0.2), rgba(139,92,246,0.2))',
                border: '2px solid rgba(34,211,238,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexDirection: 'column', gap: 6,
              }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="rgba(34,211,238,0.6)" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(34,211,238,0.4)', letterSpacing: 1 }}>PHOTO</span>
              </div>

              {/* Floating badges */}
              <div style={{
                position: 'absolute', top: -10, right: -20,
                background: 'rgba(13,18,32,0.9)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(34,211,238,0.2)', borderRadius: 12,
                padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(34,211,238,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--cyan)" stroke="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, fontWeight: 700, color: '#f0f4ff' }}>+50</div>
                  <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 10, color: 'rgba(240,244,255,0.5)' }}>مشروع</div>
                </div>
              </div>

              <div style={{
                position: 'absolute', bottom: 10, left: -30,
                background: 'rgba(13,18,32,0.9)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(251,191,36,0.2)', borderRadius: 12,
                padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(251,191,36,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--gold)" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </div>
                <div>
                  <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, fontWeight: 700, color: '#f0f4ff' }}>7+ سنوات</div>
                  <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 10, color: 'rgba(240,244,255,0.5)' }}>خبرة</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          opacity: visible ? 0.5 : 0, transition: 'opacity 1s ease 1.5s',
        }}>
          <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.4)', letterSpacing: 2 }}>تمرير</span>
          <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(34,211,238,0.6), transparent)', animation: 'scrollPulse 2s ease infinite' }} />
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Hero });
