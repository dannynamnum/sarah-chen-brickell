const stats = [
  { value: '14+', label: 'Years in Brickell' },
  { value: '$2.4B', label: 'In Closed Sales' },
  { value: '340+', label: 'Homes Placed' },
  { value: '#1', label: 'Brickell Specialist' },
];

export default function LifestyleStrip() {
  return (
    <section className="bg-near-black overflow-hidden" aria-label="About Sarah Chen">
      <div className="flex flex-col lg:flex-row">
        {/* Left: stacked lifestyle images */}
        <div className="relative lg:w-1/2 h-[500px] lg:h-auto grid grid-cols-2">
          <div className="relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/1727619/pexels-photo-1727619.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&dpr=1"
              alt="Couple enjoying the Brickell waterfront at golden hour"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=600&h=700&dpr=1"
              alt="Professional enjoying morning coffee with a Miami skyline view"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right: agent profile + stats */}
        <div className="lg:w-1/2 flex flex-col justify-center px-8 py-16 lg:px-16 lg:py-20">
          <p className="font-sans text-xs tracking-widest-plus text-gold uppercase mb-6">
            Your Agent
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-white leading-tight mb-6">
            Fourteen years,
            <br />
            <em className="italic font-light">one neighborhood.</em>
          </h2>
          <p className="font-sans text-sm font-light text-stone-light leading-relaxed mb-3 max-w-sm">
            Sarah Chen has spent over a decade immersed in Brickell's evolving skyline — from pre-construction deals to resale penthouses. She doesn't just show properties; she introduces clients to their next chapter.
          </p>
          <p className="font-sans text-sm font-light text-stone-light leading-relaxed mb-12 max-w-sm">
            With deep relationships across every major building and developer, Sarah consistently delivers access that other agents simply don't have.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-3xl text-gold font-light mb-1">{s.value}</p>
                <p className="font-sans text-[10px] tracking-widest text-stone uppercase">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
