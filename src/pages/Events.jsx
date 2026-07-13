import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventCard from '../components/EventCard';

const categories = ['All', 'Chandigarh', 'Himachal', 'Bollywood', 'Techno', 'Live Band'];

const allEvents = [
  { title: 'Sector 26 Satire Night', date: 'Jul 18, 2026', price: '399', category: 'Chandigarh', venue: 'The Hype Club, Sector 26', image: 'https://images.unsplash.com/photo-1574391881207-b8baec43711b?q=80&w=1974&auto=format&fit=crop' },
  { title: 'Shimla Rooftop Sundowner', date: 'Jul 20, 2026', price: '599', category: 'Himachal', venue: 'Cloud 9 Bar, Mall Road Shimla', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Manali Psyche Trance Night', date: 'Jul 25, 2026', price: '799', category: 'Himachal', venue: 'Lazy Dog Lounge, Old Manali', image: 'https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=2076&auto=format&fit=crop' },
  { title: 'Mohali Bass Drop', date: 'Jul 27, 2026', price: '499', category: 'Techno', venue: 'Playground Club, Mohali', image: 'https://images.unsplash.com/photo-1504509546545-e000b4a62425?q=80&w=2072&auto=format&fit=crop' },
  { title: 'Kasol Moonlit Rave', date: 'Aug 01, 2026', price: '999', category: 'Himachal', venue: 'Pink Floyd Café, Kasol', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Elante Saturday Night Live', date: 'Aug 05, 2026', price: '699', category: 'Chandigarh', venue: 'Underdoggs, Elante Mall', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Bollywood Unplugged Shimla', date: 'Aug 08, 2026', price: '449', category: 'Bollywood', venue: 'Café Shimla Times, The Ridge', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Full Moon Kasol Trance', date: 'Aug 12, 2026', price: '1299', category: 'Himachal', venue: 'Evergreen Café, Kasol', image: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2070&auto=format&fit=crop' },
  { title: 'Sector 7 Throwback Thursday', date: 'Aug 15, 2026', price: '349', category: 'Bollywood', venue: 'Paaras International, Sector 7', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop' },
];

const barServices = [
  {
    name: 'Picante',
    base: 'Tequila',
    description: 'Spicy meets smooth — fresh chili, lime, and agave with a smoky kick.',
    price: '₹420',
    image: 'https://images.unsplash.com/photo-1556855810-ac404aa91e85?q=80&w=2070&auto=format&fit=crop',
    tag: 'Spicy',
  },
  {
    name: 'Psychdelic Sunset',
    base: 'Vodka',
    description: 'Passion fruit, orange liqueur, and a gradient of sunset colors in every sip.',
    price: '₹380',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop',
    tag: 'Signature',
  },
  {
    name: 'Neon Gin Fizz',
    base: 'Gin',
    description: 'London dry gin, elderflower, cucumber, and a fizzy tonic finish.',
    price: '₹350',
    image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=2070&auto=format&fit=crop',
    tag: 'Classic',
  },
  {
    name: 'Baileys Velvet',
    base: 'Baileys',
    description: 'Creamy Baileys, espresso, and chocolate — dessert in a glass.',
    price: '₹400',
    image: 'https://images.unsplash.com/photo-1574006852726-31d021e4f6a5?q=80&w=2070&auto=format&fit=crop',
    tag: 'Creamy',
  },
  {
    name: 'Mountain Mule',
    base: 'Vodka',
    description: 'Vodka, ginger beer, fresh lime, and Himalayan mint from our garden.',
    price: '₹350',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1957&auto=format&fit=crop',
    tag: 'Fresh',
  },
  {
    name: 'Himalayan Negroni',
    base: 'Gin',
    description: 'Gin, Campari, sweet vermouth — stirred to perfection with orange peel.',
    price: '₹400',
    image: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?q=80&w=1974&auto=format&fit=crop',
    tag: 'Bold',
  },
];

const Events = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const filteredEvents = activeCategory === 'All' ? allEvents : allEvents.filter((e) => e.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        {/* Bar Hero Banner */}
        <section className="relative mb-20">
          <div className="relative h-[60vh] min-h-[400px] overflow-hidden rounded-b-3xl mx-6">
            <img
              src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop"
              alt="HimPsychdelic Bar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 flex items-end pb-16 px-8 md:px-16">
              <div>
                <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-4">
                  Bar & Events
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
                  Our <span className="text-gradient">Events</span>
                </h1>
                <p className="text-secondary text-lg max-w-xl">
                  From pulsating techno nights to handcrafted cocktails — we curate experiences that linger long after the last beat drops.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bar Services / Signature Drinks */}
        <section className="mb-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <div className="inline-block px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-xs font-medium mb-4">
                  Our Craft
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Signature <span className="text-purple-500">Drinks</span>
                </h2>
                <p className="text-secondary max-w-xl">
                  Every drink tells a story — from smoky picante to velvety Baileys, our bartenders craft magic.
                </p>
              </div>
              <Link to="/menu" className="text-purple-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                Full Menu <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {barServices.map((drink, i) => (
                <div
                  key={i}
                  className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={drink.image}
                      alt={drink.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-purple-600/90 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
                        {drink.base}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-white border border-white/20">
                        {drink.tag}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl font-bold text-white">{drink.name}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-secondary text-sm leading-relaxed mb-4">
                      {drink.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-purple-400">{drink.price}</span>
                      <Link
                        to="/booking"
                        className="px-5 py-2 rounded-full border border-border bg-card hover:bg-purple-600 hover:text-white text-sm font-semibold transition-all duration-300"
                      >
                        Order Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bar Ambiance Strip */}
        <section className="mb-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { src: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop', label: 'The Bar' },
                { src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop', label: 'Live Nights' },
                { src: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=2070&auto=format&fit=crop', label: 'Cocktails' },
                { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop', label: 'The Vibe' },
              ].map((item, i) => (
                <div key={i} className="relative rounded-2xl overflow-hidden group h-48 md:h-64">
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white font-bold text-sm">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Bar Experience — Himachali Culture */}
        <section className="mb-24">
          <div className="container mx-auto px-6">
            {/* Hero Banner */}
            <div className="relative rounded-3xl overflow-hidden mb-12 h-[50vh] min-h-[350px]">
              <img
                src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1957&auto=format&fit=crop"
                alt="Open Bar Setup in Himachal"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute inset-0 flex items-end p-8 md:p-12">
                <div>
                  <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-4">
                    We Come To You
                  </div>
                  <h2 className="text-4xl md:text-5xl font-extrabold mb-3">
                    Open Bar <span className="text-gradient">Anywhere</span>
                  </h2>
                  <p className="text-secondary text-lg max-w-xl">
                    From mountain-top cafés to farmhouses — we set up a full-service bar at your chosen location, infused with authentic Himachali vibes.
                  </p>
                </div>
              </div>
            </div>

            {/* Himachali Culture Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="glass-card rounded-3xl p-8 text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-purple-600/10 flex items-center justify-center mx-auto mb-5 text-3xl group-hover:bg-purple-600/20 transition-colors">
                  🍎
                </div>
                <h3 className="text-xl font-bold mb-2">Himachali Apple Cider</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Fresh-pressed apple cider cocktails made from Kullu orchards — raw, unfiltered, and authentically hill.
                </p>
              </div>

              <div className="glass-card rounded-3xl p-8 text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-purple-600/10 flex items-center justify-center mx-auto mb-5 text-3xl group-hover:bg-purple-600/20 transition-colors">
                  🏔️
                </div>
                <h3 className="text-xl font-bold mb-2">Mountain Open Bar</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  We set up at any location — Shimla rooftops, Manali valleys, Kasol riversides. Full bar with trained mixologists.
                </p>
              </div>

              <div className="glass-card rounded-3xl p-8 text-center group hover:-translate-y-1 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-purple-600/10 flex items-center justify-center mx-auto mb-5 text-3xl group-hover:bg-purple-600/20 transition-colors">
                  🎶
                </div>
                <h3 className="text-xl font-bold mb-2">Local Folk + EDM Fusion</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Traditional Himachali folk music blended with electronic beats — a sound you won't find anywhere else.
                </p>
              </div>
            </div>

            {/* Bar Setup Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card rounded-3xl overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop"
                    alt="Open bar setup"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-xl font-bold text-white mb-1">Pop-Up Bar Events</h3>
                    <p className="text-gray-300 text-sm">Festions, weddings, corporate retreats — we bring the bar to you.</p>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-3xl overflow-hidden group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
                    alt="Live music bar night"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-xl font-bold text-white mb-1">Live Music Nights</h3>
                    <p className="text-gray-300 text-sm">Local bands and DJs performing under the Himalayan sky.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Himachali Specials Strip */}
            <div className="mt-8 glass-card rounded-2xl px-6 py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🥃</span>
                <div>
                  <p className="font-bold text-sm">Himachali GHC Special</p>
                  <p className="text-dim text-xs">Local grain whisky cocktails</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🍷</span>
                <div>
                  <p className="font-bold text-sm">Apple Wine from Kullu</p>
                  <p className="text-dim text-xs">Handmade orchard wine</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🍯</span>
                <div>
                  <p className="font-bold text-sm">Honey Mead from Chamba</p>
                  <p className="text-dim text-xs">Ancient recipe, modern twist</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🫖</span>
                <div>
                  <p className="font-bold text-sm">Kangra Chai Toddy</p>
                  <p className="text-dim text-xs">Tea-infused cocktail</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <div className="container mx-auto px-6 mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Upcoming <span className="text-purple-500">Nights</span>
            </h2>
            <p className="text-secondary">Pick your vibe and grab your tickets.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                    : 'glass-card text-muted hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
          {filteredEvents.length === 0 && (
            <div className="text-center py-20">
              <p className="text-dim text-lg">No events in this category yet. Check back soon!</p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="container mx-auto px-6 mt-20">
          <div className="glass-card rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want to <span className="text-purple-500">Host Your Own Event?</span>
            </h2>
            <p className="text-secondary max-w-xl mx-auto mb-8">
              We offer private event hosting for birthdays, corporate parties, and special celebrations.
            </p>
            <Link to="/contact" className="btn-primary inline-block">Contact Us</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Events;
