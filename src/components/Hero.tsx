import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Video / poster background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source
          src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      {/* Subtle gradient at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-near-black/60 to-transparent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl mx-auto">
        {/* Eyebrow */}
        <p className="font-sans text-xs tracking-widest-plus text-gold uppercase mb-6">
          Brickell · Miami
        </p>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-white leading-tight mb-6">
          Brickell Living,
          <br />
          <em className="italic font-light">Redefined.</em>
        </h1>

        <p className="font-sans text-sm font-light text-white/70 leading-relaxed max-w-sm mb-10">
          Curated residences for those who expect more — from their home and from their agent.
        </p>

        <div className="flex flex-col items-center gap-4 w-full max-w-xs">
          <a
            href="#contact"
            className="w-full min-h-[52px] flex items-center justify-center font-sans text-xs font-medium tracking-widest uppercase bg-gold text-near-black hover:bg-gold-light transition-colors duration-300 px-8"
            aria-label="Schedule a private showing with Sarah Chen"
          >
            Schedule a Private Showing
          </a>

          <a
            href="tel:+13054770000"
            className="flex items-center gap-2 min-h-[44px] font-sans text-xs tracking-widest text-white/60 hover:text-gold transition-colors duration-200 uppercase"
            aria-label="Call Sarah Chen at 305-477-0000"
          >
            <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
            305.477.0000
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10" aria-hidden="true">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-gold/50" />
      </div>
    </section>
  );
}
