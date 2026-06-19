'use client'

import Image from 'next/image'

const galleryItems = [
  {
    src: '/images/menu-ayam.svg',
    alt: 'Ayam Menu',
    label: 'Ayam',
    emoji: '🍗',
    span: 'col-span-1 row-span-1',
    gradient: 'from-amber-900/50 to-orange-900/40',
  },
  {
    src: '/images/menu-ikan.svg',
    alt: 'Ikan & Seafood Menu',
    label: 'Ikan & Seafood',
    emoji: '🐟',
    span: 'col-span-1 row-span-2',
    gradient: 'from-blue-900/40 to-cyan-900/30',
  },
  {
    src: '/images/menu-daging.svg',
    alt: 'Daging Menu',
    label: 'Daging',
    emoji: '🥩',
    span: 'col-span-1 row-span-1',
    gradient: 'from-red-900/50 to-orange-900/40',
  },
  {
    src: '/images/sambal-varieties.svg',
    alt: 'Sambal Varieties',
    label: 'Sambal Selection',
    emoji: '🌶️',
    span: 'col-span-2 row-span-1',
    gradient: 'from-red-900/50 to-rose-900/40',
  },
  {
    src: '/images/menu-minuman.svg',
    alt: 'Minuman Menu',
    label: 'Minuman',
    emoji: '🥤',
    span: 'col-span-1 row-span-1',
    gradient: 'from-green-900/40 to-teal-900/30',
  },
]

function GalleryCard({ item }: { item: typeof galleryItems[0] }) {
  return (
    <div className={`relative rounded-2xl overflow-hidden image-zoom ${item.span}`} style={{ minHeight: '200px' }}>
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
        onError={(e) => {
          const target = e.currentTarget as HTMLImageElement
          target.style.display = 'none'
        }}
      />
      {/* Always-visible fallback layer (shown when image fails) */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center`}
        style={{ zIndex: 1 }}
      >
        <span className="text-5xl mb-3" style={{ filter: 'drop-shadow(0 0 15px rgba(249,115,22,0.5))' }}>
          {item.emoji}
        </span>
        <span
          className="text-white text-xl font-bold"
          style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.1em' }}
        >
          {item.label.toUpperCase()}
        </span>
      </div>
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4" style={{ zIndex: 2 }}>
        <span className="text-white font-semibold text-sm">{item.label}</span>
      </div>
      <div className="absolute inset-0 border border-white/5 rounded-2xl pointer-events-none" style={{ zIndex: 3 }} />
    </div>
  )
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#0f0f0f' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12 pre-animate">
          <span className="section-label">Photo Gallery</span>
          <h2
            className="mt-3 text-5xl sm:text-6xl lg:text-7xl text-white"
            style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.03em' }}
          >
            OUR FOOD <span className="text-gradient-fire">GALLERY</span>
          </h2>
          <div className="fire-divider max-w-xs mx-auto mt-4" />
          <p className="mt-4 text-zinc-400 text-base max-w-lg mx-auto">
            From sizzling ribs to crispy fish — every dish is a visual feast. See why people can't stop posting about us.
          </p>
        </div>

        {/* Desktop grid */}
        <div className="hidden sm:grid grid-cols-3 grid-rows-2 gap-4 h-[500px] pre-animate">
          {galleryItems.map((item, i) => (
            <div
              key={item.src}
              className={`relative group rounded-2xl overflow-hidden image-zoom ${item.span}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 1200px) 50vw, 33vw"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center pointer-events-none`}
              >
                <span className="text-5xl mb-3" style={{ filter: 'drop-shadow(0 0 15px rgba(249,115,22,0.5))' }}>
                  {item.emoji}
                </span>
                <span
                  className="text-white text-2xl font-bold"
                  style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.1em' }}
                >
                  {item.label.toUpperCase()}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white font-semibold">{item.label}</span>
              </div>
              <div className="absolute inset-0 border border-white/8 rounded-2xl pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="sm:hidden grid grid-cols-2 gap-3">
          {galleryItems.map((item, i) => (
            <div
              key={item.src}
              className={`relative group rounded-xl overflow-hidden ${i === 3 ? 'col-span-2' : ''}`}
              style={{ height: i === 3 ? '180px' : '160px' }}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover"
                sizes="50vw"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement
                  target.style.display = 'none'
                }}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center`}
              >
                <span className="text-4xl mb-2">{item.emoji}</span>
                <span
                  className="text-white text-lg font-bold text-center px-2"
                  style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.08em' }}
                >
                  {item.label.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Social CTA */}
        <div className="mt-10 text-center pre-animate">
          <p className="text-zinc-500 text-sm mb-3">Follow us & tag your meal!</p>
          <div className="flex justify-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-fire flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
              Instagram
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-fire flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
