import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-surface pt-24 pb-12 border-t border-border transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Logo size={32} />
              <span className="text-xl font-bold tracking-tight">PsychdelicBar</span>
            </Link>
            <p className="text-dim text-sm leading-relaxed mb-8">
              The premier bar and event destination in the heart of Himachal. 
              Elevating your nights with luxury and rhythm.
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-dim text-sm">
              <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li><Link to="/events" className="hover:text-foreground transition-colors">Upcoming Events</Link></li>
              <li><Link to="/menu" className="hover:text-foreground transition-colors">Our Menu</Link></li>
              <li><Link to="/booking" className="hover:text-foreground transition-colors">Private Booking</Link></li>
              <li><Link to="/gallery" className="hover:text-foreground transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-dim text-sm">
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-foreground transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-bold mb-6">Newsletter</h4>
            <p className="text-dim text-sm mb-4">Stay updated with the latest events.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-input border border-border text-foreground rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-purple-500 transition-colors placeholder:text-dim"
              />
              <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-faint text-xs">
          <p>© 2026 HimPsychdelic Bar. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="hover:text-foreground transition-colors">Facebook</a>
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
