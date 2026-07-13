import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import MainContent from '../components/MainContent';
import Footer from '../components/Footer';

const featuredDrinks = [
  { name: 'Picante', price: '₹420', type: 'Tequila', image: 'https://images.unsplash.com/photo-1556855810-ac404aa91e85?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Psychdelic Sunset', price: '₹380', type: 'Vodka', image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Neon Gin Fizz', price: '₹350', type: 'Gin', image: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=2070&auto=format&fit=crop' },
  { name: 'Baileys Velvet', price: '₹400', type: 'Baileys', image: 'https://images.unsplash.com/photo-1574006852726-31d021e4f6a5?q=80&w=2070&auto=format&fit=crop' },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />

        {/* About Section */}
        <section className="py-24 bg-background transition-colors duration-300">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left — Image */}
              <div className="relative">
                <div className="glass-card rounded-3xl overflow-hidden h-[450px]">
                  <img
                    src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop"
                    alt="Our Bartender at Work"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Stats Card */}
                <div className="absolute -bottom-6 -right-4 md:right-6 glass-card rounded-2xl p-5 shadow-2xl shadow-purple-500/10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-purple-600/20 flex items-center justify-center">
                      <span className="text-3xl">🏆</span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold">Best Bar</p>
                      <p className="text-dim text-xs">Himachal & Chandigarh 2025</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right — Content */}
              <div>
                <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">
                  About PsychdelicBar
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  The <span className="text-purple-500">Best Bar</span> in the Mountains
                </h2>
                <p className="text-secondary leading-relaxed mb-6">
                  We are not just a bar — we are an experience. Nestled in the heart of Himachal, PsychdelicBar brings together world-class mixology, electrifying music, and the serene beauty of the Himalayas.
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="glass-card rounded-2xl p-5 text-center">
                    <p className="text-4xl font-extrabold text-purple-400 mb-1">50+</p>
                    <p className="text-secondary text-sm">Signature Cocktails</p>
                  </div>
                  <div className="glass-card rounded-2xl p-5 text-center">
                    <p className="text-4xl font-extrabold text-purple-400 mb-1">50+</p>
                    <p className="text-secondary text-sm">Fresh Mocktails</p>
                  </div>
                  <div className="glass-card rounded-2xl p-5 text-center">
                    <p className="text-4xl font-extrabold text-purple-400 mb-1">10+</p>
                    <p className="text-secondary text-sm">Expert Bartenders</p>
                  </div>
                  <div className="glass-card rounded-2xl p-5 text-center">
                    <p className="text-4xl font-extrabold text-purple-400 mb-1">500+</p>
                    <p className="text-secondary text-sm">Events Hosted</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <div>
                      <p className="font-semibold">Genuine Prices, No Hidden Costs</p>
                      <p className="text-dim text-sm">Premium drinks at honest prices. What you see is what you pay.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <div>
                      <p className="font-semibold">Your Choice, Our Priority</p>
                      <p className="text-dim text-sm">Custom menus, personal preferences, dietary needs — we listen first.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </span>
                    <div>
                      <p className="font-semibold">Award-Winning Bartenders</p>
                      <p className="text-dim text-sm">Trained mixologists who turn every drink into art.</p>
                    </div>
                  </div>
                </div>

                <Link to="/menu" className="btn-primary inline-block">Explore Our Menu</Link>
              </div>
            </div>
          </div>
        </section>

        <MainContent />

        {/* Menu Preview */}
        <section className="py-24 bg-background transition-colors duration-300">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Crafted <span className="text-purple-500">Drinks</span></h2>
                <p className="text-secondary max-w-xl">Handcrafted cocktails, refreshing mocktails, and premium spirits — each drink is a masterpiece.</p>
              </div>
              <Link to="/menu" className="text-purple-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">Full Menu <span>→</span></Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDrinks.map((drink, i) => (
                <div key={i} className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <img src={drink.image} alt={drink.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-purple-600/90 text-xs font-bold uppercase tracking-wider backdrop-blur-md">{drink.type}</div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold group-hover:text-purple-400 transition-colors">{drink.name}</h3>
                      <span className="text-purple-400 font-bold">{drink.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bar Ambiance Strip */}
        <section className="py-12 bg-surface transition-colors duration-300">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { src: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop', label: 'The Bar' },
                { src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop', label: 'Live Nights' },
                { src: 'https://images.unsplash.com/photo-1556855810-ac404aa91e85?q=80&w=2070&auto=format&fit=crop', label: 'Craft Drinks' },
                { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop', label: 'The Vibe' },
              ].map((item, i) => (
                <div key={i} className="relative rounded-2xl overflow-hidden group h-40 md:h-56">
                  <img src={item.src} alt={item.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-white font-bold text-xs">{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Venue Teaser */}
        <section className="py-24 bg-surface transition-colors duration-300">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="glass-card rounded-3xl overflow-hidden h-80 md:h-96">
                <img src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop" alt="HimPsychdelic Venue" className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">The <span className="text-purple-500">Venue</span></h2>
                <p className="text-secondary leading-relaxed mb-6">Nestled in the Himalayas, our venue combines industrial-chic design with mountain serenity.</p>
                <ul className="space-y-3 text-secondary text-sm mb-8">
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />300+ capacity with indoor & outdoor zones</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />Funktion-One sound system & LED visuals</li>
                  <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />Rooftop lounge with bonfire & stargazing</li>
                </ul>
                <Link to="/venue" className="btn-primary inline-block">Explore Venue</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
