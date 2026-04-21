// Achievements Section
const Achievements = () => {
  const items = [
    { type: 'cert', title: 'AWS Certified Solutions Architect', org: 'Amazon Web Services', year: '2024', color: 'var(--gold)' },
    { type: 'award', title: 'جائزة أفضل ورقة بحثية', org: 'مؤتمر IEEE للبرمجيات — دبي', year: '2023', color: 'var(--cyan)' },
    { type: 'cert', title: 'Google Professional Data Engineer', org: 'Google Cloud', year: '2023', color: 'var(--gold)' },
    { type: 'publication', title: 'كتاب: هندسة البرمجيات الحديثة', org: 'دار نشر التقنية العربية', year: '2022', color: 'rgba(167,139,250,1)' },
    { type: 'award', title: 'مطور العام — المملكة العربية السعودية', org: 'مجتمع المطورين العرب', year: '2022', color: 'var(--cyan)' },
    { type: 'cert', title: 'PMP — Project Management Professional', org: 'PMI Institute', year: '2021', color: 'var(--gold)' },
    { type: 'publication', title: 'بحث: AI-Driven Code Quality', org: 'Journal of Software Engineering', year: '2021', color: 'rgba(167,139,250,1)' },
    { type: 'award', title: 'منحة بحثية تكنولوجيا المستقبل', org: 'وزارة الاتصالات والتقنية', year: '2020', color: 'var(--cyan)' },
  ];

  const typeLabel = { cert: 'شهادة', award: 'جائزة', publication: 'منشور' };

  return (
    <section id="achievements" data-screen-label="07 Achievements" style={{ padding: '100px 2rem', background: 'rgba(255,255,255,0.015)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="الإنجازات" />
        <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', marginTop: 16, marginBottom: 56 }}>شهادات وجوائز وإنجازات</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="achievements-grid">
          {items.map((item, i) => (
            <div key={i} style={{
              background: 'rgba(13,18,32,0.7)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: '24px 20px', transition: 'all 0.25s',
              borderTop: `2px solid ${item.color}30`,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = `${item.color}30`; e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,0,0,0.25)`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow = ''; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${item.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="1.5">
                    {item.type === 'cert' ? <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></> :
                     item.type === 'award' ? <><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></> :
                     <><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></>}
                  </svg>
                </div>
                <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.35)' }}>{item.year}</span>
              </div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 10, fontWeight: 700, color: item.color, marginBottom: 8, letterSpacing: 0.5 }}>{typeLabel[item.type]}</div>
              <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 14, color: '#f0f4ff', lineHeight: 1.5, marginBottom: 8 }}>{item.title}</h3>
              <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.4)', lineHeight: 1.5, margin: 0 }}>{item.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const Testimonials = () => {
  const [active, setActive] = React.useState(0);
  const testimonials = [
    { name: 'أحمد الشهري', role: 'المدير التنفيذي، شركة تقنية', text: 'صالح ليس مجرد مطور ممتاز — إنه شريك استراتيجي حقيقي. قدّم لنا حلولاً تقنية غيّرت مسار المنتج كلياً، وكان دائماً متقدماً خطوة على المشاكل قبل ظهورها.' },
    { name: 'سارة المطيري', role: 'مدير المنتج، منصة تعليمية', text: 'التعاون مع صالح كان من أفضل قراراتنا. يجمع بين العمق التقني والفهم الحقيقي لاحتياجات المستخدم، مما جعل المنتج يتجاوز توقعاتنا بكثير.' },
    { name: 'د. محمد العتيبي', role: 'أستاذ مشارك، جامعة الملك فهد', text: 'زميل بحثي بامتياز. يتعامل مع الأبحاث بصرامة علمية عالية، وقدرته على ربط النظرية بالتطبيق العملي نادرة في مجال هندسة البرمجيات.' },
    { name: 'نورا الغامدي', role: 'مؤسسة شركة ناشئة', text: 'من أوصلنا من فكرة على ورقة إلى منتج حقيقي في السوق. حافظ على الجودة التقنية العالية مع الالتزام بالجداول الزمنية الضيقة لبيئة الستارت-آب.' },
  ];

  return (
    <section id="testimonials" data-screen-label="08 Testimonials" style={{ padding: '100px 2rem' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionLabel label="آراء العملاء" />
        <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', marginTop: 16, marginBottom: 56 }}>ماذا يقول من عملوا معي</h2>

        {/* Main testimonial */}
        <div style={{
          background: 'rgba(13,18,32,0.7)', border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 24, padding: '48px', position: 'relative', overflow: 'hidden', marginBottom: 24,
        }}>
          <div style={{
            position: 'absolute', top: 20, right: 28,
            fontFamily: 'Georgia, serif', fontSize: 120, color: 'rgba(34,211,238,0.06)', lineHeight: 1,
            userSelect: 'none', pointerEvents: 'none',
          }}>"</div>
          <p style={{
            fontFamily: 'Cairo, sans-serif', fontSize: 18, lineHeight: 2,
            color: 'rgba(240,244,255,0.8)', marginBottom: 32, position: 'relative',
            fontStyle: 'italic',
          }}>
            {testimonials[active].text}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: 'rgba(34,211,238,0.1)', border: '2px solid rgba(34,211,238,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 16, color: 'var(--cyan)',
            }}>
              {testimonials[active].name[0]}
            </div>
            <div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 15, color: '#f0f4ff' }}>{testimonials[active].name}</div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.45)' }}>{testimonials[active].role}</div>
            </div>
            <div style={{ marginRight: 'auto', display: 'flex', gap: 3 }}>
              {[1,2,3,4,5].map(s => <div key={s} style={{ width: 14, height: 14 }}>
                <svg viewBox="0 0 24 24" fill="var(--gold)" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>)}
            </div>
          </div>
        </div>

        {/* Selectors */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }} className="testimonial-nav">
          {testimonials.map((t, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              background: active === i ? 'rgba(34,211,238,0.1)' : 'rgba(13,18,32,0.5)',
              border: active === i ? '1.5px solid rgba(34,211,238,0.3)' : '1px solid rgba(255,255,255,0.07)',
              borderRadius: 12, padding: '14px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'right',
            }}>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, fontWeight: 700, color: active === i ? '#f0f4ff' : 'rgba(240,244,255,0.5)', marginBottom: 2 }}>{t.name}</div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: active === i ? 'var(--cyan)' : 'rgba(240,244,255,0.3)' }}>{t.role.split('،')[0]}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

// Blog Section
const Blog = () => {
  const posts = [
    { title: 'مستقبل هندسة البرمجيات في عصر الذكاء الاصطناعي', excerpt: 'كيف ستغير أدوات AI مهنة المطور خلال السنوات الخمس القادمة، وما الذي يبقى ثابتاً أمام هذه التحولات.', date: 'مارس ٢٠٢٦', readTime: '8 دقائق', category: 'تقنية' },
    { title: 'بناء فرق تطوير عالية الأداء: دروس من الميدان', excerpt: 'تجاربي العملية في قيادة فرق متعددة التخصصات وأهم الأخطاء التي تعلمت منها على مدار سبع سنوات.', date: 'فبراير ٢٠٢٦', readTime: '12 دقيقة', category: 'قيادة' },
    { title: 'Clean Architecture: هل هي حقاً تستحق العناء؟', excerpt: 'تحليل نقدي لمبادئ Clean Architecture وتقييم متى تكون المعمارية النظيفة قيمة مضافة ومتى تكون تعقيداً زائداً.', date: 'يناير ٢٠٢٦', readTime: '10 دقائق', category: 'برمجة' },
  ];

  return (
    <section id="blog" data-screen-label="09 Blog" style={{ padding: '100px 2rem', background: 'rgba(255,255,255,0.015)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="المقالات" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 16, marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', margin: 0 }}>أحدث المقالات</h2>
          <button style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, fontWeight: 700, background: 'none', border: '1px solid rgba(34,211,238,0.2)', color: 'var(--cyan)', padding: '10px 22px', borderRadius: 10, cursor: 'pointer' }}>عرض الكل</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="blog-grid">
          {posts.map((p, i) => (
            <article key={i} style={{
              background: 'rgba(13,18,32,0.7)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(34,211,238,0.2)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <div style={{
                height: 140, background: `linear-gradient(135deg, rgba(34,211,238,${0.05 + i*0.02}) 0%, rgba(139,92,246,0.05) 100%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8,
                borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'relative',
              }}>
                <div style={{ position: 'absolute', opacity: 0.03, inset: 0, backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 20px)', backgroundSize: '28px 28px' }} />
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
                <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(34,211,238,0.3)', letterSpacing: 1 }}>ARTICLE COVER</span>
              </div>
              <div style={{ padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 10, fontWeight: 700, background: 'rgba(34,211,238,0.08)', color: 'var(--cyan)', padding: '3px 10px', borderRadius: 100, border: '1px solid rgba(34,211,238,0.15)' }}>{p.category}</span>
                  <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.35)' }}>{p.readTime} قراءة</span>
                </div>
                <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 15, color: '#f0f4ff', lineHeight: 1.6, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, lineHeight: 1.8, color: 'rgba(240,244,255,0.5)', marginBottom: 20 }}>{p.excerpt}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.35)' }}>{p.date}</span>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--cyan)', fontFamily: 'Cairo, sans-serif', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, padding: 0 }}>
                    اقرأ المزيد
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Achievements, Testimonials, Blog });
