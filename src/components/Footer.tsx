import { Instagram, Linkedin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-near-black pt-16 pb-10 px-5" aria-label="Site footer">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-16">
          {/* Brand */}
          <div className="max-w-xs">
            <p className="font-sans text-xs tracking-widest-plus text-white uppercase mb-4">
              Sarah Chen
            </p>
            <p className="font-serif text-lg text-stone-light leading-relaxed italic font-light">
              "Brickell isn't just a neighborhood. It's a way of choosing how you live."
            </p>
          </div>

          {/* Contact details */}
          <div className="flex flex-col gap-4">
            <p className="font-sans text-[10px] tracking-widest text-stone uppercase mb-1">
              Direct Contact
            </p>
            <a
              href="tel:+13054770000"
              className="flex items-center gap-2.5 min-h-[44px] font-sans text-sm text-stone-light hover:text-gold transition-colors duration-200"
              aria-label="Call Sarah Chen"
            >
              <Phone size={14} strokeWidth={1.5} aria-hidden="true" />
              305.477.0000
            </a>
            <a
              href="mailto:sarah@sarahchenre.com"
              className="flex items-center gap-2.5 min-h-[44px] font-sans text-sm text-stone-light hover:text-gold transition-colors duration-200"
              aria-label="Email Sarah Chen"
            >
              <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
              sarah@sarahchenre.com
            </a>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <p className="font-sans text-[10px] tracking-widest text-stone uppercase mb-1">
              Navigate
            </p>
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-3">
                {['Listings', 'Newsletter', 'Neighborhood', 'Contact'].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="font-sans text-sm text-stone-light hover:text-gold transition-colors duration-200 min-h-[44px] flex items-center"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social */}
          <div>
            <p className="font-sans text-[10px] tracking-widest text-stone uppercase mb-5">
              Follow Along
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="Sarah Chen on Instagram"
                className="w-11 h-11 flex items-center justify-center border border-stone/20 text-stone-light hover:border-gold hover:text-gold transition-all duration-200"
              >
                <Instagram size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="Sarah Chen on LinkedIn"
                className="w-11 h-11 flex items-center justify-center border border-stone/20 text-stone-light hover:border-gold hover:text-gold transition-all duration-200"
              >
                <Linkedin size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stone/10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-sans text-xs text-stone/50">
            &copy; {new Date().getFullYear()} Sarah Chen Real Estate. All rights reserved.
          </p>
          <p className="font-sans text-xs text-stone/50">
            Licensed Real Estate Agent · Douglas Elliman Real Estate
          </p>
        </div>
      </div>
    </footer>
  );
}
