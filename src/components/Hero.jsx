import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-8">
          The Ultimate Bar Experience in Himachal
        </div>
        
        <h1 className="text-6xl md:text-8xl font-extrabold mb-8 leading-tight">
          Unleash the <br />
          <span className="text-gradient">Psychdelic Night</span>
        </h1>
        
        <p className="text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Experience the fusion of mountain serenity and electrifying nightlife. 
          Premium cocktails, world-class DJs, and an atmosphere that transcends reality.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="/events" className="btn-primary w-full sm:w-auto text-center">
            Explore Events
          </Link>
          <Link to="/menu" className="px-8 py-3 rounded-full border border-border bg-card hover:bg-card-hover transition-all font-semibold w-full sm:w-auto text-center">
            View Menu
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl mx-auto">
          {[
            { label: 'Events Hosted', value: '500+' },
            { label: 'Happy Guests', value: '10k+' },
            { label: 'Premium Drinks', value: '150+' },
            { label: 'DJ Artists', value: '40+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-dim text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
