import { Bed, Bath, Maximize2, ChevronRight } from 'lucide-react';

const listings = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
    building: 'Brickell Flatiron',
    address: '1000 Brickell Plaza, Unit 4701',
    price: '$3,450,000',
    beds: 3,
    baths: 3.5,
    sqft: '2,840',
    tag: 'New Listing',
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
    building: 'Una Residences',
    address: '175 SE 25th Rd, Unit 3802',
    price: '$5,200,000',
    beds: 4,
    baths: 4.5,
    sqft: '3,620',
    tag: 'Waterfront',
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/2029667/pexels-photo-2029667.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
    building: 'Reach Brickell City Centre',
    address: '68 SE 6th St, Unit 2104',
    price: '$1,875,000',
    beds: 2,
    baths: 2,
    sqft: '1,490',
    tag: 'City Views',
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
    building: 'SLS LUX Brickell',
    address: '801 S Miami Ave, Unit 5503',
    price: '$2,690,000',
    beds: 3,
    baths: 3,
    sqft: '2,120',
    tag: 'Penthouse Collection',
  },
];

export default function Listings() {
  return (
    <section id="listings" className="bg-off-white py-24 px-5" aria-labelledby="listings-heading">
      <div className="max-w-screen-xl mx-auto">
        {/* Section header */}
        <div className="mb-14 md:flex md:items-end md:justify-between">
          <div>
            <p className="font-sans text-xs tracking-widest-plus text-gold uppercase mb-3">
              Featured Properties
            </p>
            <h2
              id="listings-heading"
              className="font-serif text-4xl sm:text-5xl font-light text-near-black leading-tight"
            >
              Current Listings
            </h2>
          </div>
          <a
            href="#contact"
            className="hidden md:flex items-center gap-1 font-sans text-xs tracking-widest text-stone hover:text-gold transition-colors duration-200 uppercase mt-4 md:mt-0 min-h-[44px]"
          >
            View all listings <ChevronRight size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Cards — horizontal scroll on mobile, 2-col grid on md+ */}
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-2 md:overflow-visible md:pb-0 -mx-5 px-5 md:mx-0 md:px-0">
          {listings.map((listing) => (
            <article
              key={listing.id}
              className="min-w-[300px] sm:min-w-[340px] md:min-w-0 flex-shrink-0 snap-start bg-white group cursor-pointer"
              aria-label={`${listing.building}, ${listing.address}, listed at ${listing.price}`}
            >
              {/* Photo */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={listing.image}
                  alt={`Interior of ${listing.building}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="font-sans text-[10px] tracking-widest uppercase bg-near-black/80 text-white px-3 py-1.5">
                    {listing.tag}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <p className="font-sans text-[10px] tracking-widest-plus text-stone uppercase mb-1">
                  {listing.building}
                </p>
                <p className="font-serif text-2xl font-medium text-near-black mb-1 leading-tight">
                  {listing.price}
                </p>
                <p className="font-sans text-xs text-stone mb-4">{listing.address}</p>

                <div className="flex items-center gap-5 border-t border-stone/15 pt-4">
                  <div className="flex items-center gap-1.5 text-stone" aria-label={`${listing.beds} bedrooms`}>
                    <Bed size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-sans text-xs">{listing.beds} bd</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-stone" aria-label={`${listing.baths} bathrooms`}>
                    <Bath size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-sans text-xs">{listing.baths} ba</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-stone" aria-label={`${listing.sqft} square feet`}>
                    <Maximize2 size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-sans text-xs">{listing.sqft} sf</span>
                  </div>
                </div>

                <button
                  className="mt-5 w-full min-h-[44px] font-sans text-xs tracking-widest uppercase border border-near-black/20 text-near-black hover:border-gold hover:text-gold transition-colors duration-200"
                  aria-label={`Request details for ${listing.building}`}
                >
                  Request Details
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-center mt-10 md:hidden">
          <a
            href="#contact"
            className="flex items-center gap-1 font-sans text-xs tracking-widest text-stone hover:text-gold transition-colors duration-200 uppercase min-h-[44px]"
          >
            View all listings <ChevronRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
