import { Link } from 'react-router-dom';
import EventCard from './EventCard';

const MainContent = () => {
  const events = [
    {
      title: "Sector 26 Satire Night",
      date: "Jul 18, 2026",
      price: "399",
      category: "Chandigarh",
      venue: "The Hype Club, Sector 26",
      image: "https://images.unsplash.com/photo-1574391881207-b8baec43711b?q=80&w=1974&auto=format&fit=crop"
    },
    {
      title: "Shimla Rooftop Sundowner",
      date: "Jul 20, 2026",
      price: "599",
      category: "Himachal",
      venue: "Cloud 9 Bar, Mall Road Shimla",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Manali Psyche Trance Night",
      date: "Jul 25, 2026",
      price: "799",
      category: "Himachal",
      venue: "Lazy Dog Lounge, Old Manali",
      image: "https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?q=80&w=2076&auto=format&fit=crop"
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Upcoming <span className="text-purple-500">Events</span></h2>
            <p className="text-secondary max-w-xl">
              From Chandigarh's hottest clubs to Himachal's mountain bars — 
              the best nights across the region.
            </p>
          </div>
          <Link to="/events" className="text-purple-400 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
            View All Events <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MainContent;
