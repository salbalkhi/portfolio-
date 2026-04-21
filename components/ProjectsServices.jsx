// Projects Section
const Projects = () => {
  const [activeFilter, setActiveFilter] = React.useState('all');

  const filters = [
    { id: 'all', label: 'الكل' },
    { id: 'web', label: 'تطوير الويب' },
    { id: 'ai', label: 'الذكاء الاصطناعي' },
    { id: 'research', label: 'بحثي' },
    { id: 'design', label: 'تصميم' },
  ];

  const projects = [
    { id: 1, title: 'منصة إدارة المشاريع الذكية', desc: 'نظام SaaS متكامل لإدارة فرق التطوير مع تحليلات ذكاء اصطناعي لتتبع الأداء وتوقع المخاطر.', tags: ['React', 'Node.js', 'ML'], category: 'ai', featured: true },
    { id: 2, title: 'نظام التحليل الدلالي للنصوص العربية', desc: 'ورقة بحثية ونموذج NLP متخصص في تحليل النصوص العربية وتصنيفها تلقائياً بدقة 94%.', tags: ['Python', 'NLP', 'Research'], category: 'research', featured: true },
    { id: 3, title: 'تطبيق التعلم التكيفي', desc: 'منصة تعليمية تستخدم خوارزميات التعلم الآلي لتخصيص مسار التعلم لكل طالب بشكل ديناميكي.', tags: ['React Native', 'AI', 'UX'], category: 'web', featured: true },
    { id: 4, title: 'هوية بصرية — شركة تقنية ناشئة', desc: 'تصميم هوية بصرية كاملة لشركة SaaS تشمل الشعار، دليل الأسلوب، والمواد التسويقية.', tags: ['Brand', 'Figma', 'Design'], category: 'design', featured: false },
    { id: 5, title: 'بنية معمارية للأنظمة الموزعة', desc: 'إطار عمل معماري مفتوح المصدر لبناء أنظمة microservices بمرونة وأداء عاليين.', tags: ['Architecture', 'Docker', 'K8s'], category: 'web', featured: false },
    { id: 6, title: 'نموذج التنبؤ بجودة الكود', desc: 'بحث دكتوراه: نموذج تعلم عميق يتنبأ بمقاييس جودة الكود المصدري قبل المراجعة اليدوية.', tags: ['Deep Learning', 'Research'], category: 'research', featured: false },
  ];

  const filtered = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" data-screen-label="05 Projects" style={{ padding: '100px 2rem', background: 'rgba(255,255,255,0.015)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="الأعمال" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 16, marginBottom: 48, flexWrap: 'wrap', gap: 24 }}>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', margin: 0 }}>مشاريع مختارة</h2>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button key={f.id} onClick={() => setActiveFilter(f.id)} style={{
                fontFamily: 'Cairo, sans-serif', fontSize: 13, fontWeight: 600,
                background: activeFilter === f.id ? 'var(--cyan)' : 'rgba(255,255,255,0.05)',
                color: activeFilter === f.id ? '#070b14' : 'rgba(240,244,255,0.6)',
                border: activeFilter === f.id ? 'none' : '1px solid rgba(255,255,255,0.08)',
                padding: '8px 18px', borderRadius: 100, cursor: 'pointer', transition: 'all 0.2s',
              }}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="projects-grid">
          {filtered.map((p, i) => (
            <div key={p.id} style={{
              background: 'rgba(13,18,32,0.7)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer',
              display: 'flex', flexDirection: 'column',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = 'rgba(34,211,238,0.2)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.3)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow = ''; }}
            >
              {/* Mockup */}
              <div style={{
                height: 180, background: `linear-gradient(135deg, rgba(34,211,238,${0.06 + i * 0.02}) 0%, rgba(139,92,246,${0.04 + i * 0.01}) 100%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', borderBottom: '1px solid rgba(255,255,255,0.05)',
                flexDirection: 'column', gap: 8,
              }}>
                <div style={{
                  position: 'absolute', inset: 0, opacity: 0.03,
                  backgroundImage: 'repeating-linear-gradient(0deg, #fff 0, #fff 1px, transparent 0, transparent 24px), repeating-linear-gradient(90deg, #fff 0, #fff 1px, transparent 0, transparent 24px)',
                }} />
                <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(34,211,238,0.12)', border: '1px solid rgba(34,211,238,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="1.5">
                    {p.category === 'research' ? <><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></> :
                     p.category === 'ai' ? <><path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v3"/><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></> :
                     p.category === 'design' ? <><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></> :
                     <><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>}
                  </svg>
                </div>
                <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(34,211,238,0.3)', letterSpacing: 1 }}>PROJECT MOCKUP</span>
                {p.featured && (
                  <div style={{
                    position: 'absolute', top: 12, left: 12,
                    background: 'rgba(251,191,36,0.15)', color: 'var(--gold)',
                    border: '1px solid rgba(251,191,36,0.25)',
                    fontFamily: 'Cairo, sans-serif', fontSize: 10, fontWeight: 700,
                    padding: '3px 10px', borderRadius: 100,
                  }}>مميز</div>
                )}
              </div>
              {/* Content */}
              <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 16, color: '#f0f4ff', marginBottom: 10, lineHeight: 1.5 }}>{p.title}</h3>
                <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, lineHeight: 1.8, color: 'rgba(240,244,255,0.5)', flex: 1, marginBottom: 18 }}>{p.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontFamily: 'Cairo, sans-serif', fontSize: 10, fontWeight: 600, background: 'rgba(255,255,255,0.05)', color: 'rgba(240,244,255,0.45)', padding: '3px 8px', borderRadius: 6 }}>{t}</span>
                    ))}
                  </div>
                  <button style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--cyan)', fontFamily: 'Cairo, sans-serif', fontSize: 12, fontWeight: 700,
                    display: 'flex', alignItems: 'center', gap: 4, padding: 0, whiteSpace: 'nowrap',
                  }}>
                    عرض
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6"/></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Services Section
const Services = () => {
  const services = [
    { icon: 'code', title: 'تطوير البرمجيات', desc: 'بناء تطبيقات ومنصات ويب وجوال عالية الجودة بأحدث التقنيات وأفضل ممارسات الصناعة.', features: ['تطبيقات Full-Stack', 'APIs و Microservices', 'تحسين الأداء'] },
    { icon: 'research', title: 'الاستشارات التقنية', desc: 'مرافقة الفرق التقنية والمؤسسات في اتخاذ القرارات المعمارية وتحسين العمليات البرمجية.', features: ['مراجعة المعمارية', 'تدريب الفرق', 'خارطة طريق تقنية'] },
    { icon: 'ux', title: 'تصميم UX/UI', desc: 'تصميم تجارب مستخدم سلسة وجذابة تحقق أهداف المنتج وتُسعد المستخدم النهائي.', features: ['بحث المستخدم', 'النماذج التفاعلية', 'نظام التصميم'] },
    { icon: 'research2', title: 'البحث الأكاديمي', desc: 'مساعدة في صياغة الأوراق البحثية وتحكيمها، وتطبيق المنهجيات العلمية في مشاريع التطوير.', features: ['كتابة الأوراق', 'تحليل البيانات', 'منهجية البحث'] },
    { icon: 'content', title: 'صناعة المحتوى التقني', desc: 'كتابة مقالات تقنية، دورات تعليمية، وأدلة مهنية لنشر المعرفة وبناء الحضور الرقمي.', features: ['مقالات تقنية', 'دورات تعليمية', 'ندوات متخصصة'] },
    { icon: 'ai', title: 'حلول الذكاء الاصطناعي', desc: 'تصميم وبناء نماذج تعلم آلي وحلول NLP مخصصة تحل مشاكل أعمال حقيقية.', features: ['نماذج ML', 'معالجة اللغة', 'تحليل بيانات'] },
  ];

  const icons = {
    code: <><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
    research: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    ux: <><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></>,
    research2: <><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></>,
    content: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>,
    ai: <><path d="M12 2a2 2 0 012 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 017 7h1a1 1 0 110 2h-1v1a2 2 0 01-2 2v1a1 1 0 11-2 0v-1H7v1a1 1 0 11-2 0v-1a2 2 0 01-2-2v-1H2a1 1 0 110-2h1a7 7 0 017-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 012-2z"/></>,
  };

  return (
    <section id="services" data-screen-label="06 Services" style={{ padding: '100px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="الخدمات" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 16, marginBottom: 56, flexWrap: 'wrap', gap: 16 }}>
          <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', margin: 0 }}>كيف أستطيع مساعدتك</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="services-grid">
          {services.map((s, i) => (
            <div key={i} style={{
              background: 'rgba(13,18,32,0.6)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, padding: 28, transition: 'all 0.3s', cursor: 'default',
              display: 'flex', flexDirection: 'column',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.2)'; e.currentTarget.style.background = 'rgba(13,18,32,0.9)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(13,18,32,0.6)'; e.currentTarget.style.transform = ''; }}
            >
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(34,211,238,0.08)', border: '1px solid rgba(34,211,238,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="1.5">{icons[s.icon]}</svg>
              </div>
              <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 16, color: '#f0f4ff', marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, lineHeight: 1.8, color: 'rgba(240,244,255,0.5)', flex: 1, marginBottom: 20 }}>{s.desc}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
                {s.features.map((f, fi) => (
                  <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--cyan)', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: 'rgba(240,244,255,0.55)' }}>{f}</span>
                  </div>
                ))}
              </div>
              <button style={{
                fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 13,
                background: 'rgba(34,211,238,0.08)', color: 'var(--cyan)',
                border: '1px solid rgba(34,211,238,0.2)',
                padding: '10px 0', borderRadius: 10, cursor: 'pointer', width: '100%',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--cyan)'; e.currentTarget.style.color = '#070b14'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(34,211,238,0.08)'; e.currentTarget.style.color = 'var(--cyan)'; }}
              >طلب الخدمة</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { Projects, Services });
