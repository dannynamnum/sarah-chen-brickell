const categories = [
  {
    label: 'Dining',
    caption: 'From rooftop izakayas to Michelin-recognised tasting menus — all within a 5-minute walk.',
    image: 'https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=700&h=700&dpr=1',
  },
  {
    label: 'Wellness',
    caption: 'World-class spas, Equinox, and sunrise yoga overlooking Biscayne Bay.',
    image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=700&h=700&dpr=1',
  },
  {
    label: 'Culture',
    caption: 'Pérez Art Museum, Adrienne Arsht Center, and a thriving local gallery scene steps away.',
    image: 'https://images.pexels.com/photos/1839919/pexels-photo-1839919.jpeg?auto=compress&cs=tinysrgb&w=700&h=700&dpr=1',
  },
  {
    label: 'Waterfront',
    caption: 'Bayside strolls, private marina access, and golden-hour skyline views every evening.',
    image: 'https://images.pexels.com/photos/1081685/pexels-photo-1081685.jpeg?auto=compress&cs=tinysrgb&w=700&h=700&dpr=1',
  },
];

export default function Neighborhood() {
  return (
    <section
      className="bg-off-white py-24 px-5"
      aria-labelledby="neighborhood-heading"
    >
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="font-sans text-xs tracking-widest-plus text-gold uppercase mb-3">
            The Brickell Life
          </p>
          <h2
            id="neighborhood-heading"
            className="font-serif text-4xl sm:text-5xl font-light text-near-black leading-tight"
          >
            A neighborhood as curated
            <br className="hidden sm:block" />
            <em className="italic font-light"> as your home.</em>
          </h2>
        </div>

        {/* 2×2 grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          {categories.map((cat) => (
            <article
              key={cat.label}
              className="relative group overflow-hidden aspect-square"
              aria-label={`${cat.label}: ${cat.caption}`}
            >
              <img
                src={cat.image}
                alt={`Brickell ${cat.label.toLowerCase()} scene`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-near-black/75 via-near-black/20 to-transparent"
                aria-hidden="true"
              />

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <p className="font-sans text-[9px] sm:text-[10px] tracking-widest-plus text-gold uppercase mb-1 sm:mb-2">
                  {cat.label}
                </p>
                <p className="hidden sm:block font-sans text-xs text-white/80 leading-relaxed">
                  {cat.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile captions below grid */}
        <div className="grid grid-cols-2 gap-3 mt-3 sm:hidden">
          {categories.map((cat) => (
            <p key={`cap-${cat.label}`} className="font-sans text-[11px] text-stone leading-relaxed">
              {cat.caption}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
