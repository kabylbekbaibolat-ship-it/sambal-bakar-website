const features = [
  {
    icon: '🍗',
    title: 'Fresh Ayam Daily',
    desc: 'We source only the freshest chicken daily, marinated with our secret blend of spices for that deep, rich flavour.',
  },
  {
    icon: '🌶️',
    title: '5 Signature Sambals',
    desc: 'Choose from Sambal On Fire, Hejo, Embe, Gepuk, or Gudob — each sambal crafted with passion and bold Malaysian heat.',
  },
  {
    icon: '🔥',
    title: 'Grilled to Perfection',
    desc: 'Every dish is flame-grilled to order, giving you that authentic smoky char and juicy tenderness in every bite.',
  },
  {
    icon: '🏠',
    title: 'Casual Happening Vibes',
    desc: 'A warm, energetic atmosphere where families, friends, and food lovers gather to enjoy great Malaysian grilled food.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#0f0f0f' }}>
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(249,115,22,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16 pre-animate">
          <span className="section-label">About Us</span>
          <h2
            className="mt-3 text-5xl sm:text-6xl lg:text-7xl text-white"
            style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.03em' }}
          >
            WHY PEOPLE <span className="text-gradient-fire">LOVE US</span>
          </h2>
          <div className="fire-divider max-w-xs mx-auto mt-4" />
          <p className="mt-6 text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            At Sambal Bakar On Fire, we believe every meal should be an <span className="text-orange-400">experience</span>.
            Fresh ingredients. Bold flavours. Real fire.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="glass-card rounded-2xl p-6 card-hover pre-animate"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div
                className="w-14 h-14 rounded-xl glass-warm flex items-center justify-center text-2xl mb-5 animate-fire-glow"
              >
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Story strip */}
        <div className="mt-16 rounded-2xl overflow-hidden glass-card border border-orange-500/10">
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <span className="section-label mb-3">Our Story</span>
              <h3
                className="text-3xl sm:text-4xl text-white mb-4"
                style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.03em' }}
              >
                BORN FROM THE <span className="text-gradient-fire">FIRE</span>
              </h3>
              <p className="text-zinc-400 leading-relaxed mb-4">
                Sambal Bakar On Fire started with one simple belief — that Malaysian grilled food deserved to be bold, fresh, and unforgettable.
                Nestled in Kota Warisan, we've been serving the community with smoky BBQ dishes and fiery sambals that keep people coming back.
              </p>
              <p className="text-zinc-400 leading-relaxed">
                From our famous <span className="text-orange-400 font-semibold">Set Iga Bakar</span> to our crowd-favourite{' '}
                <span className="text-orange-400 font-semibold">Sambal On Fire</span>, every item on our menu is a labour of love.
              </p>
              <div className="mt-6 flex gap-6">
                <div>
                  <div
                    className="text-3xl text-gradient-fire font-bold"
                    style={{ fontFamily: 'var(--font-bebas), system-ui' }}
                  >
                    4.8★
                  </div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Google Rating</div>
                </div>
                <div>
                  <div
                    className="text-3xl text-gradient-fire font-bold"
                    style={{ fontFamily: 'var(--font-bebas), system-ui' }}
                  >
                    450+
                  </div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Happy Customers</div>
                </div>
                <div>
                  <div
                    className="text-3xl text-gradient-fire font-bold"
                    style={{ fontFamily: 'var(--font-bebas), system-ui' }}
                  >
                    5
                  </div>
                  <div className="text-xs text-zinc-500 uppercase tracking-widest">Sambals</div>
                </div>
              </div>
            </div>
            <div
              className="min-h-[280px] lg:min-h-0 flex items-center justify-center relative overflow-hidden"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(249,115,22,0.2) 0%, rgba(239,68,68,0.1) 40%, rgba(10,10,10,0) 70%)',
              }}
            >
              <div className="text-center p-8">
                <div className="text-8xl mb-4 animate-float">🔥</div>
                <div
                  className="text-4xl text-white"
                  style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.05em' }}
                >
                  OPEN DAILY
                </div>
                <div className="text-orange-400 font-semibold text-lg mt-1">Until 11:00 PM</div>
                <div className="text-zinc-500 text-sm mt-2">Kota Warisan, Sepang, Selangor</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
