const reviews = [
  {
    name: 'Sarah M.',
    avatar: '👩',
    stars: 5,
    date: '2 weeks ago',
    text: 'Sambal dia memang sedap gila! The Sambal On Fire is no joke — proper fiery but so flavourful. Iga bakar was perfectly charred. Highly recommended!',
    dish: 'Set Iga Bakar',
  },
  {
    name: 'Ahmad R.',
    avatar: '👨',
    stars: 5,
    date: '1 month ago',
    text: 'Ayam fresh, banyak pilihan sambal. Saya try Sambal Hejo and it was surprisingly bold and delicious. Best tempat makan around Kota Warisan!',
    dish: 'Set Ayam Goreng',
  },
  {
    name: 'Farah K.',
    avatar: '👩‍🦱',
    stars: 5,
    date: '3 weeks ago',
    text: 'Iga bakar dia memang mantap! The beef ribs were so tender and juicy — worth every ringgit. Will definitely be coming back again and again!',
    dish: 'Set Iga Bakar',
  },
  {
    name: 'Rizwan A.',
    avatar: '👨‍🦲',
    stars: 5,
    date: '2 months ago',
    text: 'Suasana happening, makanan sedap, harga berpatutan. Set Talapia Terbang was amazing — super crispy and the sambal was perfectly spicy. 10/10!',
    dish: 'Set Talapia Terbang',
  },
  {
    name: 'Nurul H.',
    avatar: '👩‍🦳',
    stars: 5,
    date: '1 week ago',
    text: 'Udang harimau dia besar dan fresh! Grilled perfectly, smoky and juicy. My family loves this place. We come every week without fail!',
    dish: 'Set Udang Harimau',
  },
  {
    name: 'Daniel T.',
    avatar: '👨‍🦱',
    stars: 5,
    date: '3 months ago',
    text: 'Best discovery in Kota Warisan. Set Kribo Rangup is underrated — super crunchy with the egg omelette combo. Sambal Gepuk was rich and nutty, loved it!',
    dish: 'Set Kribo Rangup',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < count ? 'text-amber-400' : 'text-zinc-700'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#0a0a0a' }}>
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(251,191,36,0.05) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16 pre-animate">
          <span className="section-label">Customer Reviews</span>
          <h2
            className="mt-3 text-5xl sm:text-6xl lg:text-7xl text-white"
            style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.03em' }}
          >
            WHAT PEOPLE <span className="text-gradient-fire">SAY</span>
          </h2>
          <div className="fire-divider max-w-xs mx-auto mt-4" />

          {/* Overall rating */}
          <div className="mt-8 inline-flex items-center gap-6 glass-card px-8 py-4 rounded-2xl">
            <div className="text-center">
              <div
                className="text-5xl text-gradient-fire"
                style={{ fontFamily: 'var(--font-bebas), system-ui' }}
              >
                4.8
              </div>
              <div className="flex justify-center mt-1">
                <Stars count={5} />
              </div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">Overall</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div
                className="text-5xl text-gradient-fire"
                style={{ fontFamily: 'var(--font-bebas), system-ui' }}
              >
                450+
              </div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">Reviews</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div
                className="text-5xl text-gradient-fire"
                style={{ fontFamily: 'var(--font-bebas), system-ui' }}
              >
                99%
              </div>
              <div className="text-xs text-zinc-500 mt-1 uppercase tracking-widest">Recommend</div>
            </div>
          </div>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="glass-card rounded-2xl p-6 card-hover pre-animate flex flex-col"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full glass-warm flex items-center justify-center text-2xl">
                    {r.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{r.name}</div>
                    <div className="text-zinc-600 text-xs">{r.date}</div>
                  </div>
                </div>
                <svg className="w-6 h-6 text-orange-500/40 shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>

              <Stars count={r.stars} />

              <p className="mt-3 text-zinc-300 text-sm leading-relaxed flex-1">"{r.text}"</p>

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
                <svg className="w-3.5 h-3.5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span className="text-xs text-zinc-500">Ordered: <span className="text-zinc-400">{r.dish}</span></span>
              </div>
            </div>
          ))}
        </div>

        {/* Google reviews CTA */}
        <div className="mt-10 text-center pre-animate">
          <a
            href="https://www.google.com/search?q=Sambal+Bakar+On+Fire+Kota+Warisan+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-fire inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Read All Reviews on Google
          </a>
        </div>
      </div>
    </section>
  )
}
