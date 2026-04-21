// About + Stats Section
const About = () => {
  const stats = [
    { value: '7+', label: 'سنوات خبرة' },
    { value: '50+', label: 'مشروع منجز' },
    { value: '30+', label: 'عميل راضٍ' },
    { value: '12+', label: 'ورقة بحثية' },
  ];

  return (
    <section id="about" data-screen-label="02 About" style={{ padding: '100px 2rem', position: 'relative' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="نبذة عني" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center', marginTop: 60 }} className="about-grid">
          {/* Visual side */}
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '100%', aspectRatio: '4/5', borderRadius: 24,
              background: 'linear-gradient(135deg, rgba(34,211,238,0.07) 0%, rgba(139,92,246,0.05) 100%)',
              border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: 12, position: 'relative', overflow: 'hidden',
            }}>
              {/* Striped placeholder */}
              <div style={{
                position: 'absolute', inset: 0, opacity: 0.04,
                backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
                backgroundSize: '14px 14px',
              }} />
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span style={{ fontFamily: 'monospace', fontSize: 10, color: 'rgba(34,211,238,0.3)', letterSpacing: 2 }}>PROFILE PHOTO</span>
            </div>
            {/* Decorative card */}
            <div style={{
              position: 'absolute', bottom: -20, right: -20,
              background: 'rgba(13,18,32,0.95)', backdropFilter: 'blur(16px)',
              border: '1px solid rgba(34,211,238,0.15)', borderRadius: 16,
              padding: '16px 20px', minWidth: 160,
            }}>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 11, color: 'rgba(240,244,255,0.45)', marginBottom: 4 }}>التخصص الأكاديمي</div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 14, fontWeight: 700, color: '#f0f4ff' }}>هندسة البرمجيات</div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: 'var(--cyan)', marginTop: 2 }}>PhD Candidate</div>
            </div>
          </div>

          {/* Content side */}
          <div>
            <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#f0f4ff', marginBottom: 20, lineHeight: 1.3 }}>
              أبني جسراً بين<br />
              <span style={{ color: 'var(--cyan)' }}>البحث والتطبيق</span>
            </h2>
            <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 15, lineHeight: 2, color: 'rgba(240,244,255,0.6)', marginBottom: 16 }}>
              مهندس برمجيات وباحث أكاديمي متخصص في هندسة البرمجيات وتصميم الأنظمة. أحمل شغفاً حقيقياً بتحويل التحديات التقنية المعقدة إلى حلول أنيقة وقابلة للتوسع.
            </p>
            <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 15, lineHeight: 2, color: 'rgba(240,244,255,0.6)', marginBottom: 36 }}>
              عملت مع شركات ناشئة ومؤسسات دولية، وقدمت استشاراتي في مجال تحسين العمليات التقنية وبناء فرق التطوير البرمجي عالية الأداء.
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 36 }}>
              {['Python', 'React', 'Node.js', 'ML/AI', 'Cloud', 'Agile', 'UX Design', 'Research'].map(tag => (
                <span key={tag} style={{
                  fontFamily: 'Cairo, sans-serif', fontSize: 12, fontWeight: 600,
                  background: 'rgba(34,211,238,0.08)', color: 'var(--cyan)',
                  border: '1px solid rgba(34,211,238,0.15)',
                  padding: '5px 12px', borderRadius: 100,
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 1, marginTop: 60, background: 'rgba(255,255,255,0.05)',
          borderRadius: 20, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.07)',
        }} className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} style={{
              padding: '36px 24px', textAlign: 'center',
              background: 'rgba(7,11,20,0.8)',
              borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(34,211,238,0.05)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(7,11,20,0.8)'}
            >
              <div style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 900, fontSize: '2.2rem', color: 'var(--cyan)', marginBottom: 6 }}>{s.value}</div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.5)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Skills Section
const Skills = () => {
  const categories = [
    {
      title: 'مهارات تقنية',
      icon: '⚙',
      skills: [
        { name: 'هندسة البرمجيات', level: 95 },
        { name: 'تطوير الواجهات', level: 88 },
        { name: 'الذكاء الاصطناعي / ML', level: 82 },
        { name: 'قواعد البيانات', level: 90 },
        { name: 'Cloud & DevOps', level: 78 },
      ],
    },
    {
      title: 'مهارات بحثية',
      icon: '🔬',
      skills: [
        { name: 'البحث الأكاديمي', level: 92 },
        { name: 'تحليل البيانات', level: 86 },
        { name: 'كتابة الأوراق العلمية', level: 88 },
        { name: 'المنهجية البحثية', level: 90 },
      ],
    },
    {
      title: 'مهارات إبداعية',
      icon: '✦',
      skills: [
        { name: 'تصميم UX/UI', level: 84 },
        { name: 'الكتابة التقنية', level: 90 },
        { name: 'Brand Identity', level: 75 },
        { name: 'صناعة المحتوى', level: 82 },
      ],
    },
    {
      title: 'مهارات إدارية',
      icon: '◈',
      skills: [
        { name: 'قيادة الفرق', level: 88 },
        { name: 'إدارة المشاريع', level: 85 },
        { name: 'Agile / Scrum', level: 92 },
        { name: 'الاستشارات التقنية', level: 87 },
      ],
    },
  ];

  return (
    <section id="skills" data-screen-label="03 Skills" style={{ padding: '100px 2rem', background: 'rgba(255,255,255,0.015)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionLabel label="المهارات" />
        <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', marginTop: 16, marginBottom: 56 }}>
          ما الذي أُجيده
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="skills-grid">
          {categories.map((cat, ci) => (
            <div key={ci} style={{
              background: 'rgba(13,18,32,0.6)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20, padding: 32, transition: 'border-color 0.3s',
            }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(34,211,238,0.2)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(34,211,238,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 16, color: '#f0f4ff', margin: 0 }}>{cat.title}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {cat.skills.map((sk, si) => (
                  <div key={si}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: 'rgba(240,244,255,0.75)', fontWeight: 500 }}>{sk.name}</span>
                      <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: 'var(--cyan)', fontWeight: 600 }}>{sk.level}%</span>
                    </div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 100, overflow: 'hidden' }}>
                      <div style={{
                        height: '100%', borderRadius: 100,
                        width: `${sk.level}%`,
                        background: `linear-gradient(90deg, var(--cyan), rgba(34,211,238,0.5))`,
                        transition: 'width 1s ease',
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Experience Timeline
const Experience = () => {
  const items = [
    { year: '2023 – الآن', role: 'كبير مهندسي البرمجيات', org: 'شركة تقنية رائدة', desc: 'قيادة فريق تطوير من 12 مهندساً لبناء منصة SaaS على نطاق واسع تخدم أكثر من مليون مستخدم.', type: 'work' },
    { year: '2022', role: 'باحث دكتوراه', org: 'جامعة الملك عبدالله للعلوم والتقنية', desc: 'بحث في تطبيق تقنيات الذكاء الاصطناعي على تحسين جودة البرمجيات وتقليل التعقيد المعماري.', type: 'academic' },
    { year: '2020 – 2023', role: 'مهندس برمجيات أول', org: 'استشارات تقنية دولية', desc: 'تصميم وتنفيذ بنى تحتية برمجية معقدة لعملاء في قطاعات المال والرعاية الصحية والتعليم.', type: 'work' },
    { year: '2018 – 2020', role: 'مطور Full-Stack', org: 'شركة ناشئة / Startup', desc: 'شارك مؤسس تقني لمنصة تعليمية إلكترونية حصلت على تمويل بذري ووصلت لـ 50,000 مستخدم.', type: 'startup' },
    { year: '2017', role: 'ماجستير هندسة البرمجيات', org: 'جامعة الملك فهد للبترول والمعادن', desc: 'تخرج بامتياز مع مرتبة الشرف. رسالة عن Architecture Patterns في الأنظمة الموزعة.', type: 'academic' },
  ];

  const typeColors = { work: 'var(--cyan)', academic: 'var(--gold)', startup: 'rgba(167,139,250,1)' };

  return (
    <section id="experience" data-screen-label="04 Experience" style={{ padding: '100px 2rem' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionLabel label="المسار المهني" />
        <h2 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 'clamp(1.8rem, 3vw, 2.2rem)', color: '#f0f4ff', marginTop: 16, marginBottom: 56 }}>رحلتي المهنية</h2>
        <div style={{ position: 'relative' }}>
          {/* Timeline line */}
          <div style={{ position: 'absolute', right: 19, top: 0, bottom: 0, width: 1, background: 'linear-gradient(to bottom, var(--cyan), transparent)', opacity: 0.2 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {items.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 32, paddingBottom: 40, position: 'relative' }}>
                {/* Dot */}
                <div style={{ flexShrink: 0, width: 40, display: 'flex', justifyContent: 'center', paddingTop: 4 }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: '50%',
                    background: typeColors[item.type] || 'var(--cyan)',
                    border: '3px solid rgba(7,11,20,1)',
                    boxShadow: `0 0 12px ${typeColors[item.type]}80`,
                    position: 'relative', zIndex: 1,
                  }} />
                </div>
                {/* Content */}
                <div style={{
                  flex: 1, background: 'rgba(13,18,32,0.5)', border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 16, padding: '24px 28px', transition: 'all 0.25s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.15)'; e.currentTarget.style.background = 'rgba(13,18,32,0.85)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(13,18,32,0.5)'; }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                    <div>
                      <h3 style={{ fontFamily: 'Cairo, sans-serif', fontWeight: 700, fontSize: 16, color: '#f0f4ff', margin: 0 }}>{item.role}</h3>
                      <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 13, color: typeColors[item.type], marginTop: 4, fontWeight: 600 }}>{item.org}</div>
                    </div>
                    <span style={{
                      fontFamily: 'Cairo, sans-serif', fontSize: 12, fontWeight: 600,
                      background: `${typeColors[item.type]}15`, color: typeColors[item.type],
                      padding: '4px 12px', borderRadius: 100,
                      border: `1px solid ${typeColors[item.type]}30`,
                    }}>{item.year}</span>
                  </div>
                  <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 14, lineHeight: 1.8, color: 'rgba(240,244,255,0.55)', margin: 0 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { About, Skills, Experience });
