import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Booking = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', guests: '', date: '', time: '', requests: '' });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Reservation confirmed! We will send you a confirmation email shortly.'); setFormData({ name: '', email: '', phone: '', guests: '', date: '', time: '', requests: '' }); };

  const inputClass = "bg-input border border-border text-foreground rounded-xl px-4 py-3 w-full focus:outline-none focus:border-purple-500 transition-colors placeholder:text-dim";
  const selectClass = "bg-input border border-border text-foreground rounded-xl px-4 py-3 w-full focus:outline-none focus:border-purple-500 transition-colors appearance-none";

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold mb-8 text-center">Book a <span className="text-gradient">Table</span></h1>
            <p className="text-secondary text-center mb-12">Reserve your exclusive spot for an unforgettable night.</p>

            <div className="glass-card rounded-3xl p-8 md:p-12">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Email Address</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Phone Number</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Number of Guests</label>
                  <select name="guests" value={formData.guests} onChange={handleChange} required className={selectClass}>
                    <option value="" className="bg-surface text-foreground">Select guests</option>
                    <option value="2" className="bg-surface text-foreground">2 Guests</option>
                    <option value="4" className="bg-surface text-foreground">4 Guests</option>
                    <option value="6" className="bg-surface text-foreground">6+ Guests</option>
                    <option value="vip" className="bg-surface text-foreground">VIP Lounge</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Date</label>
                  <input type="date" name="date" value={formData.date} onChange={handleChange} required className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Time</label>
                  <select name="time" value={formData.time} onChange={handleChange} required className={selectClass}>
                    <option value="" className="bg-surface text-foreground">Select time</option>
                    <option value="8pm" className="bg-surface text-foreground">08:00 PM</option>
                    <option value="9pm" className="bg-surface text-foreground">09:00 PM</option>
                    <option value="10pm" className="bg-surface text-foreground">10:00 PM</option>
                    <option value="11pm" className="bg-surface text-foreground">11:00 PM</option>
                  </select>
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="text-sm font-medium text-muted">Special Requests</label>
                  <textarea name="requests" value={formData.requests} onChange={handleChange} rows="4" placeholder="Any allergies or special occasions?" className={`${inputClass} resize-none`} />
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="btn-primary w-full py-4 text-lg">Confirm Reservation</button>
                </div>
              </form>
            </div>

            <div className="text-center mt-8">
              <p className="text-dim text-sm">Want to host a private event? <Link to="/contact" className="text-purple-400 hover:text-purple-300 transition-colors">Contact us</Link> for custom packages.</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Booking;
