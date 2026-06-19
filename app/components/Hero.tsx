'use client'

import { useEffect, useState } from 'react'

const fireParticles = ['🔥', '🌶️', '🔥', '✨', '🔥', '🌶️']

export default function Hero() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(t)
  }, [])

  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
    >
      {/* Animated fire glow orbs */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(249,115,22,0.15) 0%, rgba(239,68,68,0.08) 40%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(239,68,68,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Floating fire particles */}
      {fireParticles.map((emoji, i) => (
        <span
          key={i}
          className="absolute text-2xl pointer-events-none select-none opacity-40"
          style={{
            left: `${10 + (i * 15) % 80}%`,
            top: `${20 + (i * 23) % 60}%`,
            animation: `float ${3 + (i % 3)}s ease-in-out ${i * 0.5}s infinite`,
            fontSize: `${1.2 + (i % 3) * 0.4}rem`,
          }}
        >
          {emoji}
        </span>
      ))}

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-8 max-w-5xl mx-auto pt-20">

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass-warm mb-8 text-sm font-semibold text-orange-300 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="flex items-center gap-1">
            <span className="text-amber-400">★★★★★</span>
            <span>4.8</span>
          </span>
          <span className="w-px h-4 bg-orange-500/30" />
          <span>450+ Reviews</span>
          <span className="w-px h-4 bg-orange-500/30" />
          <span>Kota Warisan, Sepang</span>
        </div>

        {/* Main heading */}
        <h1
          className={`mb-4 transition-all duration-700 delay-150 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span
            className="block text-gradient-fire leading-none mb-2"
            style={{
              fontFamily: 'var(--font-bebas), system-ui',
              fontSize: 'clamp(3.5rem, 12vw, 9rem)',
              letterSpacing: '0.02em',
            }}
          >
            SAMBAL BAKAR
          </span>
          <span
            className="block text-white leading-none"
            style={{
              fontFamily: 'var(--font-bebas), system-ui',
              fontSize: 'clamp(2.5rem, 9vw, 6.5rem)',
              letterSpacing: '0.08em',
            }}
          >
            ON FIRE <span className="animate-fire-flicker inline-block">🔥</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-zinc-300 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          Authentic grilled flavors with <span className="text-orange-400 font-semibold">bold sambal taste</span>
          {' '}— Kota Warisan's most beloved BBQ spot
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <button
            onClick={() => handleScroll('#menu')}
            className="btn-fire px-8 py-4 rounded-full text-white font-bold text-base w-full sm:w-auto shadow-lg"
          >
            🍽️ View Our Menu
          </button>

          <a
            href="https://wa.me/601116305531?text=Hi%2C%20I%20want%20to%20order%20from%20Sambal%20Bakar%20On%20Fire"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base w-full sm:w-auto border border-green-500/50 text-green-400 hover:bg-green-500/10 hover:border-green-400 transition-all duration-300"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp Now
          </a>

          <a
            href="https://www.foodpanda.my/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-fire flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base w-full sm:w-auto"
          >
            🛵 Order on Foodpanda
          </a>
        </div>

        {/* Stats bar */}
        <div
          className={`mt-14 flex flex-wrap justify-center gap-8 sm:gap-12 transition-all duration-700 delay-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { value: '4.8★', label: 'Rating' },
            { value: '450+', label: 'Reviews' },
            { value: '5', label: 'Sambals' },
            { value: 'RM1–30', label: 'Price Range' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl sm:text-3xl font-bold text-gradient-fire"
                style={{ fontFamily: 'var(--font-bebas), system-ui' }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-scroll-bounce">
        <span className="text-xs text-zinc-600 uppercase tracking-widest">Scroll</span>
        <div className="w-5 h-8 rounded-full border border-zinc-700 flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-orange-500" />
        </div>
      </div>
    </section>
  )
}
