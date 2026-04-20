import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      className="bg-charcoal py-24 px-5"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-screen-sm mx-auto text-center">
        <p className="font-sans text-xs tracking-widest-plus text-gold uppercase mb-6">
          Exclusive Access
        </p>
        <h2
          id="newsletter-heading"
          className="font-serif text-4xl sm:text-5xl font-light text-white leading-tight mb-5"
        >
          New listings before they
          <br />
          <em className="italic font-light">hit the market.</em>
        </h2>
        <p className="font-sans text-sm font-light text-stone-light leading-relaxed mb-12 max-w-xs mx-auto">
          Join a curated list of buyers who see Brickell's best properties first — often before they're publicly listed.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center">
              <Check size={20} className="text-gold" aria-hidden="true" />
            </div>
            <p className="font-serif text-xl text-white">You're on the inside.</p>
            <p className="font-sans text-xs text-stone-light">Expect your first preview this week.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
            noValidate
          >
            <div className="flex-1">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                autoComplete="email"
                className="w-full min-h-[52px] bg-transparent border border-stone/30 text-white placeholder:text-stone font-sans text-sm px-5 focus:outline-none focus:border-gold/60 transition-colors duration-200"
                aria-label="Enter your email to join the inner circle"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="min-h-[52px] min-w-[44px] border border-gold text-gold hover:bg-gold hover:text-near-black transition-all duration-300 font-sans text-xs tracking-widest uppercase px-6 flex items-center justify-center gap-2 disabled:opacity-60"
              aria-label="Join the Inner Circle"
            >
              {loading ? (
                <span className="w-4 h-4 border border-gold/50 border-t-gold rounded-full animate-spin" aria-hidden="true" />
              ) : (
                <>
                  Join the Inner Circle
                  <ArrowRight size={14} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
