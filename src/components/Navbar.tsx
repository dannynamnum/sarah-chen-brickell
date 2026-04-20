import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-near-black/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-screen-xl mx-auto px-5 py-4 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <a
          href="#"
          className="font-sans text-xs tracking-widest-plus text-white uppercase font-medium"
          aria-label="Sarah Chen Real Estate - Home"
        >
          Sarah Chen
        </a>

        <div className="flex items-center gap-6">
          <a
            href="#listings"
            className="hidden sm:block font-sans text-xs tracking-widest text-white/70 hover:text-gold transition-colors duration-200 uppercase"
          >
            Listings
          </a>
          <a
            href="#contact"
            className="font-sans text-xs tracking-widest text-gold border border-gold/50 hover:border-gold hover:bg-gold/10 transition-all duration-200 uppercase px-4 py-2 min-h-[44px] flex items-center"
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
