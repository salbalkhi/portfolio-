// Contact + Footer
const Contact = () => {
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const [sent, setSent] = React.useState(false);
  const [sending, setSending] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1800);
  };

  const contactInfo = [
    { icon: 'mail', label: 'البريد الإلكتروني', value: 'saleh@albalkhi.dev', href: 'mailto:saleh@albalkhi.dev' },
    { icon: 'linkedin', label: 'لينكدإن', value: 'linkedin.com/in/salehalbalkhi', href: '#' },
    { icon: 'whatsapp', label: 'واتساب', value: '+966 5X XXX XXXX', href: '#' },
  ];

  return (
    <section id="contact" data-screen-label="10 Contact" style={{ padding: '100px 2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionLabel label="تواصل" />
        <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#f0f4ff', marginTop: 16, marginBottom: 12 }}>
          لنبني شيئاً <span style={{ color: 'var(--cyan)' }}>رائعاً معاً</span>
        </h2>
        <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 15, color: 'rgba(240,244,255,0.55)', lineHeight: 1.8, marginBottom: 60, maxWidth: 520 }}>
          هل لديك مشروع في ذهنك؟ أو تريد الاستفسار عن خدماتي؟ لا تتردد في التواصل — أرد خلال 24 ساعة.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 40, alignItems: 'start' }} className="contact-grid">
          {/* Info side */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 40 }}>
              {contactInfo.map((c, i) => (
                <a key={i} href={c.href} style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  background: 'rgba(13,18,32,0.6)', border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14, padding: '18px 20px', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.2)'; e.currentTarget.style.background = 'rgba(13,18,32,0.9)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(13,18,32,0.6)'; }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="1.5">
                      {c.icon === 'mail' ? <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></> :
                       c.icon === 'linkedin' ? <><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></> :
                       <><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92v2z"/></>}
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.4)', marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 14, fontWeight: 600, color: '#f0f4ff' }}>{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability card */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(34,211,238,0.08), rgba(34,211,238,0.03))',
              border: '1px solid rgba(34,211,238,0.15)', borderRadius: 16, padding: '24px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e', animation: 'blink 2s infinite' }} />
                <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 14, fontWeight: 700, color: '#f0f4ff' }}>متاح حالياً للمشاريع</span>
              </div>
              <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.55)', lineHeight: 1.7, margin: 0 }}>
                أقبل مشاريع جديدة بشكل محدود. تواصل مبكراً لضمان حجز موعدك.
              </p>
            </div>
          </div>

          {/* Form side */}
          <div style={{ background: 'rgba(13,18,32,0.7)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, padding: '40px' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(34,211,238,0.1)', border: '2px solid rgba(34,211,238,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 20, color: '#f0f4ff', marginBottom: 10 }}>تم إرسال رسالتك!</h3>
                <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 14, color: 'rgba(240,244,255,0.55)' }}>سأتواصل معك في أقرب وقت ممكن، عادةً خلال 24 ساعة.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }}
                  style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 600, fontSize: 13, background: 'none', border: '1px solid rgba(34,211,238,0.3)', color: 'var(--cyan)', padding: '10px 24px', borderRadius: 10, cursor: 'pointer', marginTop: 20 }}>
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {[
                  { key: 'name', label: 'الاسم الكامل', type: 'text', placeholder: 'اكتب اسمك الكريم' },
                  { key: 'email', label: 'البريد الإلكتروني', type: 'email', placeholder: 'example@email.com' },
                ].map(f => (
                  <div key={f.key} style={{ marginBottom: 20 }}>
                    <label style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, fontWeight: 600, color: 'rgba(240,244,255,0.7)', display: 'block', marginBottom: 8 }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      style={{
                        width: '100%', fontFamily: 'Cairo, sans-serif', fontSize: 14,
                        background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(255,255,255,0.1)',
                        borderRadius: 12, padding: '13px 16px', color: '#f0f4ff',
                        outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
                        direction: 'rtl',
                      }}
                      onFocus={e => e.target.style.borderColor = 'rgba(34,211,238,0.4)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 28 }}>
                  <label style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, fontWeight: 600, color: 'rgba(240,244,255,0.7)', display: 'block', marginBottom: 8 }}>الرسالة</label>
                  <textarea placeholder="أخبرني عن مشروعك أو استفسارك..." value={form.message}
                    onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                    rows={5}
                    style={{
                      width: '100%', fontFamily: 'Cairo, sans-serif', fontSize: 14,
                      background: 'rgba(255,255,255,0.04)', border: '1.5px solid rgba(255,255,255,0.1)',
                      borderRadius: 12, padding: '13px 16px', color: '#f0f4ff',
                      outline: 'none', resize: 'vertical', transition: 'border-color 0.2s',
                      boxSizing: 'border-box', direction: 'rtl',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(34,211,238,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>
                <button type="submit" disabled={sending} style={{
                  fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 15,
                  background: sending ? 'rgba(34,211,238,0.5)' : 'var(--cyan)',
                  color: '#070b14', border: 'none', padding: '14px', borderRadius: 12,
                  cursor: sending ? 'wait' : 'pointer', width: '100%', transition: 'all 0.2s',
                  boxShadow: '0 0 24px rgba(34,211,238,0.25)',
                }}>
                  {sending ? '...جاري الإرسال' : 'إرسال الرسالة'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ onNav }) => {
  const links = [
    { id: 'home', label: 'الرئيسية' }, { id: 'about', label: 'نبذة' },
    { id: 'projects', label: 'الأعمال' }, { id: 'services', label: 'الخدمات' },
    { id: 'blog', label: 'المقالات' }, { id: 'contact', label: 'تواصل' },
  ];

  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '60px 2rem 32px', background: 'rgba(5,8,16,0.8)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 40, marginBottom: 48 }} className="footer-grid">
          <div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 22, marginBottom: 14 }}>
              <span style={{ color: '#f0f4ff' }}>صالح</span>
              <span style={{ color: 'var(--cyan)', marginRight: 4 }}>البلخي</span>
            </div>
            <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, lineHeight: 1.9, color: 'rgba(240,244,255,0.45)', maxWidth: 280, marginBottom: 24 }}>
              مهندس برمجيات وباحث أكاديمي ومصمم. أبني حلولاً رقمية تُحدث فرقاً حقيقياً.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['in', 'gh', 'tw', 'yt'].map(s => (
                <a key={s} href="#" style={{
                  width: 36, height: 36, borderRadius: 9,
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(240,244,255,0.4)', textDecoration: 'none',
                  fontFamily: 'monospace', fontSize: 10, fontWeight: 700,
                  transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(240,244,255,0.4)'; }}
                >{s}</a>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 14, color: '#f0f4ff', marginBottom: 20 }}>روابط سريعة</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {links.map(l => (
                <button key={l.id} onClick={() => onNav(l.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.45)', padding: 0, textAlign: 'right', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(240,244,255,0.45)'}
                >{l.label}</button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 14, color: '#f0f4ff', marginBottom: 20 }}>الخدمات</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['تطوير البرمجيات', 'الاستشارات التقنية', 'تصميم UX/UI', 'البحث الأكاديمي', 'حلول الذكاء الاصطناعي'].map(s => (
                <span key={s} style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.45)' }}>{s}</span>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: 'rgba(240,244,255,0.3)' }}>
            © ٢٠٢٦ صالح البلخي — جميع الحقوق محفوظة
          </span>
          <span style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(240,244,255,0.15)', letterSpacing: 2 }}>salehalbalkhi</span>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Contact, Footer });
