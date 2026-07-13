import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const features = [
  { icon: (<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>), title: 'Live Music Stage', description: 'State-of-the-art sound system with a dedicated stage for live performances and DJ sets.' },
  { icon: (<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" /></svg>), title: 'Open-Air Terrace', description: 'Breathtaking mountain views from our rooftop terrace with cozy bonfire seating.' },
  { icon: (<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A1.5 1.5 0 003 15.546" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h2m3-6v12m4-10v8m4-6v4m4-2v0" /></svg>), title: 'Premium Bar', description: '150+ premium spirits, craft cocktails, and an extensive wine & beer selection.' },
  { icon: (<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>), title: 'VIP Lounge', description: 'Exclusive private sections with bottle service, personal host, and premium seating.' },
  { icon: (<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>), title: 'Immersive Visuals', description: '360° LED projections, laser shows, and psychedelic visual art installations.' },
  { icon: (<svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>), title: 'Late Night Hours', description: 'Open until 3 AM on weekends. The party never stops at HimPsychdelic.' },
];

const Venue = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        <section className="relative overflow-hidden mb-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center py-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">Our Space</div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">The <span className="text-gradient">Venue</span></h1>
            <p className="text-secondary text-lg max-w-2xl mx-auto">Nestled in the heart of Himachal, HimPsychdelic is where mountain serenity meets electrifying nightlife.</p>
          </div>
        </section>

        <div className="container mx-auto px-6 mb-24">
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="relative h-80 md:h-[500px]">
              <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" alt="HimPsychdelic Bar Interior" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex flex-wrap gap-6">
                  <div className="glass-card rounded-xl px-5 py-3"><p className="text-purple-400 text-sm font-semibold">Capacity</p><p className="text-foreground text-xl font-bold">300+</p></div>
                  <div className="glass-card rounded-xl px-5 py-3"><p className="text-purple-400 text-sm font-semibold">Area</p><p className="text-foreground text-xl font-bold">8,000 sq ft</p></div>
                  <div className="glass-card rounded-xl px-5 py-3"><p className="text-purple-400 text-sm font-semibold">Location</p><p className="text-foreground text-xl font-bold">Shimla, HP</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 mb-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Makes Us <span className="text-purple-500">Special</span></h2>
            <p className="text-secondary max-w-xl mx-auto">Every detail is designed to create an unforgettable experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="glass-card rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-14 h-14 rounded-2xl bg-purple-600/10 flex items-center justify-center text-purple-400 mb-6 group-hover:bg-purple-600/20 transition-colors">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="glass-card rounded-3xl overflow-hidden h-80 md:h-96">
              <img src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop" alt="Bar ambiance" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">An Atmosphere That <span className="text-purple-500">Transcends</span></h2>
              <p className="text-secondary leading-relaxed mb-6">Step into a world where the Himalayan breeze meets pulsating beats.</p>
              <ul className="space-y-4 text-secondary">
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />Industrial-chic interiors with mountain views</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />Indoor and outdoor seating zones</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />Soundproofed DJ booth with Funktion-One system</li>
                <li className="flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-purple-500 shrink-0" />Rooftop lounge with bonfire and stargazing</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6">
          <div className="glass-card rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to <span className="text-purple-500">Experience It?</span></h2>
            <p className="text-secondary max-w-xl mx-auto mb-8">Book your table now and secure your spot for the next big night.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/booking" className="btn-primary">Book a Table</Link>
              <Link to="/contact" className="px-8 py-3 rounded-full border border-border bg-card hover:bg-card-hover transition-all font-semibold">Get Directions</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Venue;
