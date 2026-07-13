const EventCard = ({ title, date, image, price, category, venue }) => {
  return (
    <div className="group glass-card rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-purple-600/90 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
          {category}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-purple-400 text-sm font-semibold">{date}</span>
          <span className="text-foreground font-bold">₹{price}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
          {title}
        </h3>

        {venue && (
          <p className="text-dim text-sm mb-4 flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {venue}
          </p>
        )}
        
        <button className="w-full py-3 rounded-xl border border-border bg-card hover:bg-purple-600 transition-all duration-300 font-semibold group-hover:border-purple-500/50">
          Get Tickets
        </button>
      </div>
    </div>
  );
};

export default EventCard;
