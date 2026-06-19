const dishes = [
  {
    emoji: '🥩',
    name: 'Set Iga Bakar',
    tag: 'Tulang Rusuk',
    desc: 'Flame-grilled beef ribs with a smoky char on the outside, tender and juicy inside. Our #1 bestseller.',
    price: 'RM 30.90',
    popular: true,
    badge: '🔥 Best Seller',
    color: 'from-red-900/30 to-orange-900/20',
    border: 'border-red-500/20',
  },
  {
    emoji: '🦐',
    name: 'Set Udang Harimau',
    tag: 'Tiger Prawns',
    desc: 'Plump tiger prawns grilled over open fire, served with our signature sambal and steamed rice.',
    price: 'RM 28.90',
    popular: true,
    badge: '⭐ Top Pick',
    color: 'from-orange-900/30 to-amber-900/20',
    border: 'border-orange-500/20',
  },
  {
    emoji: '🐟',
    name: 'Set Talapia Terbang',
    tag: 'Flying Tilapia',
    desc: 'Whole tilapia fried butterfly-style until perfectly crispy, with bold sambal on the side.',
    price: 'RM 19.90',
    popular: false,
    badge: null,
    color: 'from-yellow-900/20 to-orange-900/15',
    border: 'border-yellow-700/20',
  },
  {
    emoji: '🍗',
    name: 'Set Ayam Goreng',
    tag: 'Fried Chicken',
    desc: 'Golden crispy fried chicken with aromatic spice marinade, served with fragrant rice and sambal.',
    price: 'RM 14.90',
    popular: true,
    badge: '👑 Fan Fave',
    color: 'from-amber-900/25 to-orange-900/15',
    border: 'border-amber-700/20',
  },
  {
    emoji: '🍗',
    name: 'Set Kribo Rangup',
    tag: 'Telur Dadar',
    desc: 'Extra crunchy kribo-style chicken with a fluffy egg omelette, the comfort meal everyone loves.',
    price: 'RM 10.90',
    popular: false,
    badge: null,
    color: 'from-orange-900/20 to-red-900/15',
    border: 'border-orange-600/15',
  },
  {
    emoji: '🌶️',
    name: 'Sambal On Fire',
    tag: 'Sambal Merah',
    desc: 'Our legendary blazing red sambal — made in-house daily with fresh chillis and secret spices.',
    price: 'RM 3.20',
    popular: true,
    badge: '🌶️ Signature',
    color: 'from-red-900/30 to-rose-900/20',
    border: 'border-red-500/25',
  },
]

export default function FeaturedDishes() {
  return (
    <section id="dishes" className="py-24 lg:py-32 relative overflow-hidden" style={{ background: '#0f0f0f' }}>
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at right bottom, rgba(239,68,68,0.06) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="pre-animate-left">
            <span className="section-label">Chef's Picks</span>
            <h2
              className="mt-3 text-5xl sm:text-6xl lg:text-7xl text-white"
              style={{ fontFamily: 'var(--font-bebas), system-ui', letterSpacing: '0.03em' }}
            >
              POPULAR <span className="text-gradient-fire">DISHES</span>
            </h2>
            <div className="fire-divider max-w-[180px] mt-4" />
          </div>
          <p className="text-zinc-400 text-sm max-w-xs pre-animate-right">
            These are our most-ordered items, loved by hundreds of customers every week.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dishes.map((dish, i) => (
            <div
              key={dish.name}
              className={`group relative glass-card rounded-2xl overflow-hidden card-hover border ${dish.border} pre-animate bg-gradient-to-br ${dish.color}`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Badge */}
              {dish.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="shimmer-badge text-xs font-bold text-white px-3 py-1 rounded-full">
                    {dish.badge}
                  </span>
                </div>
              )}

              {/* Emoji visual */}
              <div
                className="h-44 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(249,115,22,0.12) 0%, transparent 70%)',
                }}
              >
                <span
                  className="text-7xl group-hover:scale-110 transition-transform duration-500"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(249,115,22,0.4))' }}
                >
                  {dish.emoji}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 border-t border-white/5">
                <div className="text-xs text-orange-400 font-semibold uppercase tracking-wider mb-1">
                  {dish.tag}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{dish.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-4">{dish.desc}</p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-2xl text-gradient-fire font-bold"
                    style={{ fontFamily: 'var(--font-bebas), system-ui' }}
                  >
                    {dish.price}
                  </span>
                  <a
                    href={`https://wa.me/601116305531?text=Hi%2C%20I%20want%20to%20order%20${encodeURIComponent(dish.name)}%20from%20Sambal%20Bakar%20On%20Fire`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-fire px-4 py-2 rounded-full text-white text-xs font-bold"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
