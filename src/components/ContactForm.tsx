import { useState } from 'react';
import { Lock, Check } from 'lucide-react';

const budgetOptions = [
  'Under $1M',
  '$1M – $2M',
  '$2M – $5M',
  '$5M – $10M',
  '$10M+',
];

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', budget: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-white py-24 px-5"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-screen-sm mx-auto">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="font-sans text-xs tracking-widest-plus text-gold uppercase mb-3">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-4xl sm:text-5xl font-light text-near-black leading-tight"
          >
            Let's find
            <br />
            <em className="italic font-light">your space.</em>
          </h2>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center gap-4 py-10">
            <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center">
              <Check size={22} className="text-gold" aria-hidden="true" />
            </div>
            <p className="font-serif text-2xl text-near-black">Thank you, {form.name.split(' ')[0]}.</p>
            <p className="font-sans text-sm text-stone text-center max-w-xs leading-relaxed">
              Sarah will be in touch within 24 hours to discuss your search.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-10"
            noValidate
            aria-label="Contact Sarah Chen"
          >
            {/* Full name */}
            <div className="relative border-b border-near-black/20 focus-within:border-gold transition-colors duration-200">
              <label
                htmlFor="contact-name"
                className="absolute top-0 left-0 font-sans text-[10px] tracking-widest text-stone uppercase"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={set('name')}
                required
                autoComplete="name"
                className="w-full pt-5 pb-2 bg-transparent font-sans text-base text-near-black focus:outline-none placeholder:text-stone/40"
                placeholder="Jane Smith"
                aria-required="true"
              />
            </div>

            {/* Phone */}
            <div className="relative border-b border-near-black/20 focus-within:border-gold transition-colors duration-200">
              <label
                htmlFor="contact-phone"
                className="absolute top-0 left-0 font-sans text-[10px] tracking-widest text-stone uppercase"
              >
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={form.phone}
                onChange={set('phone')}
                required
                autoComplete="tel"
                className="w-full pt-5 pb-2 bg-transparent font-sans text-base text-near-black focus:outline-none placeholder:text-stone/40"
                placeholder="(305) 000-0000"
                aria-required="true"
              />
            </div>

            {/* Budget range */}
            <div className="relative border-b border-near-black/20 focus-within:border-gold transition-colors duration-200">
              <label
                htmlFor="contact-budget"
                className="absolute top-0 left-0 font-sans text-[10px] tracking-widest text-stone uppercase"
              >
                Budget Range
              </label>
              <select
                id="contact-budget"
                value={form.budget}
                onChange={set('budget')}
                className="w-full pt-5 pb-2 bg-transparent font-sans text-base text-near-black focus:outline-none appearance-none cursor-pointer"
                aria-label="Select your budget range"
              >
                <option value="" disabled>Select a range</option>
                {budgetOptions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <div className="pt-2 flex flex-col items-center gap-5">
              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[54px] bg-near-black text-white hover:bg-charcoal transition-colors duration-300 font-sans text-xs tracking-widest uppercase flex items-center justify-center gap-2 disabled:opacity-60"
                aria-label="Submit contact form to Sarah Chen"
              >
                {loading ? (
                  <span className="w-4 h-4 border border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                ) : (
                  "Let's find your space"
                )}
              </button>

              <p className="flex items-center gap-1.5 font-sans text-[10px] tracking-wide text-stone/60 uppercase">
                <Lock size={10} aria-hidden="true" />
                Your information is never shared.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
