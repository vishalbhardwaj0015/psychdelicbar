import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Events', href: '/events' },
  { label: 'Venue', href: '/venue' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className={`nav-link transition-all duration-200 ${
              location.pathname === item.href ? 'text-foreground font-semibold' : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Hamburger Button - Mobile */}
      <button
        className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 z-50"
        aria-label="Toggle menu"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <span className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
        <span className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu Drawer */}
      <div className={`fixed top-0 right-0 h-full w-72 glass-card z-50 flex flex-col p-8 transition-transform duration-300 ease-in-out md:hidden ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button
          className="self-end w-10 h-10 flex items-center justify-center rounded-lg hover:bg-card-hover transition-colors"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        >
          <svg className="w-5 h-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col gap-2 mt-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setMobileOpen(false)}
              className={`rounded-xl px-4 py-3 text-lg font-medium transition-all duration-200 ${
                location.pathname === item.href
                  ? 'text-foreground bg-purple-600/10 border border-purple-500/20'
                  : 'text-muted hover:text-foreground hover:bg-card'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-auto">
          <Link to="/menu" onClick={() => setMobileOpen(false)} className="block text-center text-secondary hover:text-foreground text-sm mb-4 transition-colors">
            View Full Menu
          </Link>
          <Link to="/booking" onClick={() => setMobileOpen(false)} className="btn-primary w-full py-3 text-sm text-center block">
            Book Table
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
