'use client'

import { useState } from 'react'
import Image from 'next/image'

type MenuItem = {
  name: string
  price: number
  popular?: boolean
  desc?: string
}

type Category = {
  id: string
  label: string
  emoji: string
  image: string
  items: MenuItem[]
}

const categories: Category[] = [
  {
    id: 'ayam',
    label: 'Ayam',
    emoji: '🍗',
    image: '/images/menu-ayam.jpg',
    items: [
      { name: 'Set Ayam Goreng', price: 14.90, popular: true, desc: 'Crispy fried chicken with sambal & rice' },
      { name: 'Set Ayam Popcorn', price: 11.90, desc: 'Bite-sized crunchy popcorn chicken with sambal' },
      { name: 'Set Kribo Rangup (Telur Dadar)', price: 10.90, popular: true, desc: 'Crunchy kribo chicken with egg omelette & sambal' },
      { name: 'Set Chicken Jacket', price: 14.90, desc: 'Juicy jacket-style chicken with sambal & sides' },
    ],
  },
  {
    id: 'ikan',
    label: 'Ikan & Seafood',
    emoji: '🐟',
    image: '/images/menu-ikan.jpg',
    items: [
      { name: 'Set Talapia Terbang', price: 19.90, popular: true, desc: 'Whole crispy tilapia with sambal & rice' },
      { name: 'Set Udang Harimau', price: 28.90, popular: true, desc: 'Grilled tiger prawns with sambal & sides' },
      { name: 'Set Ikan Talapia', price: 16.90, desc: 'Classic tilapia, grilled or fried, with sambal' },
      { name: 'Set Sotong Goreng Tepung', price: 19.00, desc: 'Crispy battered squid rings with sambal' },
    ],
  },
  {
    id: 'daging',
    label: 'Daging',
    emoji: '🥩',
    image: '/images/menu-daging.jpg',
    items: [
      { name: 'Set Iga Bakar (Tulang Rusuk)', price: 30.90, popular: true, desc: 'BBQ beef ribs, flame-grilled to perfection with sambal & rice' },
      { name: 'Set Daging Dendang', price: 18.00, desc: 'Spiced slow-cooked dendang beef with sambal & rice' },
    ],
  },
  {
    id: 'sambal',
    label: 'Sambal',
    emoji: '🌶️',
    image: '/images/sambal-varieties.jpg',
    items: [
      { name: 'Sambal On Fire (Sambal Merah)', price: 3.20, popular: true, desc: 'Our signature blazing red sambal — bold and fiery' },
      { name: 'Sambal Hejo (Sambal Hijau)', price: 3.20, desc: 'Fresh green sambal with a vibrant, tangy kick' },
      { name: 'Sambal Embe (Sambal Bawang)', price: 3.20, desc: 'Rich onion sambal with deep savoury notes' },
      { name: 'Sambal Gepuk (Sambal Kacang)', price: 3.20, desc: 'Nutty peanut sambal, smooth and flavourful' },
      { name: 'Sambal Gudob', price: 3.20, desc: 'Traditional Gudob-style sambal with a unique depth' },
    ],
  },
  {
    id: 'minuman',
    label: 'Minuman',
    emoji: '🥤',
    image: '/images/menu-minuman.jpg',
    items: [
      { name: 'Mojito Fire Extinguisher (½ lit, with ice)', price: 9.90, popular: true, desc: 'Cool down with our signature fire-style mojito' },
      { name: 'Mojito Fire Extinguisher (½ lit, no ice)', price: 12.90, desc: 'Full-strength mojito, no ice version' },
      { name: 'Jus Avocado', price: 9.90, desc: 'Fresh creamy avocado juice' },
      { name: 'Soda Gembira On Fire', price: 6.90, desc: 'Our spiced twist on the classic soda gembira' },
      { name: 'Flavtte – Susu Kentai Mamak', price: 6.90, desc: 'Rich and creamy mamak-style milk drink' },
      { name: 'Sirap Ais', price: 3.60 },
      { name: 'Teh Botol', price: 3.60 },
      { name: 'Air Mineral', price: 3.00 },
    ],
  },
]

export default function Menu() {
  const [active, setActive] = useState('ayam')
  const current = categories.find((c) => c.id === active)!

  return (
    <section id="menu" className="py-24 lg:py-32" style={{ background: '#0a0a0a' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12 pre-animate">
          <span className="section-label">Full Menu</span>
          <h2
            className="mt-3 text-5xl sm:text-6xl lg:text-7xl text-white"
            style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.03em' }}
          >
            OUR <span className="text-gradient-fire">MENU</span>
          </h2>
          <div className="fire-divider max-w-xs mx-auto mt-4" />
          <p className="mt-4 text-zinc-400 text-base max-w-lg mx-auto">
            Every item served with our selection of signature sambals. Choose your heat.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`tab-btn px-5 py-2.5 rounded-full text-sm font-semibold ${
                active === cat.id ? 'active' : 'glass-card text-zinc-300'
              }`}
            >
              <span className="mr-1.5">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu photo */}
        <div className="mb-10 relative rounded-2xl overflow-hidden image-zoom pre-animate">
          <div className="relative w-full" style={{ height: '300px' }}>
            <Image
              src={current.image}
              alt={`Menu ${current.label}`}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 1200px"
              onError={(e) => {
                const target = e.currentTarget as HTMLImageElement
                target.style.display = 'none'
              }}
            />
            {/* Fallback gradient */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(249,115,22,0.12) 0%, rgba(10,10,10,0.6) 100%)',
              }}
            >
              <div className="text-6xl mb-3">{current.emoji}</div>
              <div
                className="text-3xl text-white"
                style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.1em' }}
              >
                {current.label.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Menu items grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {current.items.map((item, i) => (
            <div
              key={item.name}
              className="glass-card rounded-xl p-5 card-hover relative"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {item.popular && (
                <div className="absolute top-3 right-3">
                  <span className="shimmer-badge text-xs text-white font-bold px-2 py-0.5 rounded-full">
                    🔥 Popular
                  </span>
                </div>
              )}
              <h3 className="text-white font-semibold text-sm leading-snug mb-1 pr-14">{item.name}</h3>
              {item.desc && (
                <p className="text-zinc-500 text-xs leading-relaxed mb-3">{item.desc}</p>
              )}
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                <span
                  className="text-xl font-bold text-gradient-fire"
                  style={{ fontFamily: 'var(--font-bebas), system-ui' }}
                >
                  RM {item.price.toFixed(2)}
                </span>
                <a
                  href={`https://wa.me/601116305531?text=Hi%2C%20I%20want%20to%20order%20${encodeURIComponent(item.name)}%20from%20Sambal%20Bakar%20On%20Fire`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-orange-400 hover:text-orange-300 font-semibold transition-colors"
                >
                  Order →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://wa.me/601116305531?text=Hi%2C%20I%20want%20to%20place%20an%20order%20from%20Sambal%20Bakar%20On%20Fire"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-fire inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-bold text-base"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Order via WhatsApp
          </a>
          <p className="text-zinc-600 text-xs mt-3">All sets served with rice and your choice of sambal</p>
        </div>
      </div>
    </section>
  )
}
