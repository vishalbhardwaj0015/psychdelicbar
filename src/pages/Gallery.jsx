import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop', alt: 'Bar Interior', category: 'Venue', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1574391881207-b8baec43711b?q=80&w=1974&auto=format&fit=crop', alt: 'Neon Night Event', category: 'Events', span: '' },
  { src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop', alt: 'DJ Performance', category: 'Events', span: '' },
  { src: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1957&auto=format&fit=crop', alt: 'Cocktails', category: 'Drinks', span: '' },
  { src: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=2070&auto=format&fit=crop', alt: 'Bar Counter', category: 'Venue', span: 'md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=2076&auto=format&fit=crop', alt: 'Psytrance Event', category: 'Events', span: '' },
  { src: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?q=80&w=2072&auto=format&fit=crop', alt: 'Cocktail Making', category: 'Drinks', span: 'md:row-span-2' },
  { src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2070&auto=format&fit=crop', alt: 'Live Music', category: 'Events', span: '' },
  { src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=2070&auto=format&fit=crop', alt: 'Dance Floor', category: 'Events', span: 'md:col-span-2' },
  { src: 'https://images.unsplash.com/photo-1560512823-829485b8bf24?q=80&w=2070&auto=format&fit=crop', alt: 'Rooftop View', category: 'Venue', span: '' },
  { src: 'https://images.unsplash.com/photo-1609951651556-5334e2706168?q=80&w=1974&auto=format&fit=crop', alt: 'Drinks Spread', category: 'Drinks', span: '' },
  { src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop', alt: 'Party Crowd', category: 'Events', span: 'md:col-span-2' },
];

const filterCategories = ['All', 'Venue', 'Events', 'Drinks'];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const filtered = activeFilter === 'All' ? galleryImages : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        <section className="relative overflow-hidden mb-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center py-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">Visual Memories</div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">Our <span className="text-gradient">Gallery</span></h1>
            <p className="text-secondary text-lg max-w-2xl mx-auto">A glimpse into the magic we create every night.</p>
          </div>
        </section>

        <div className="container mx-auto px-6 mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {filterCategories.map((cat) => (
              <button key={cat} onClick={() => setActiveFilter(cat)} className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === cat ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'glass-card text-muted hover:text-foreground'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {filtered.map((img, i) => (
              <div key={i} className={`relative rounded-2xl overflow-hidden cursor-pointer group ${img.span}`} onClick={() => setLightbox(img)}>
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-semibold text-sm">{img.alt}</p>
                  <p className="text-gray-400 text-xs">{img.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {lightbox && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6 cursor-pointer" onClick={() => setLightbox(null)}>
            <button className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors" onClick={() => setLightbox(null)}>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <img src={lightbox.src} alt={lightbox.alt} className="max-w-full max-h-[85vh] rounded-2xl object-contain" onClick={(e) => e.stopPropagation()} />
            <div className="absolute bottom-8 text-center">
              <p className="text-white font-semibold">{lightbox.alt}</p>
              <p className="text-gray-400 text-sm">{lightbox.category}</p>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
