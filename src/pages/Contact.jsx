import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const contactInfo = [
  { icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>), title: 'Location', detail: 'Mall Road, Near Ridge, Shimla, Himachal Pradesh 171001' },
  { icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>), title: 'Phone', detail: '+91 9805556015' },
  { icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>), title: 'Email', detail: 'psychdelicBarGmail.com' },
  { icon: (<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>), title: 'Hours', detail: 'Mon-Sun: 5:00 PM – 3:00 AM' },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Thank you! We will get back to you soon.'); setFormData({ name: '', email: '', phone: '', subject: '', message: '' }); };

  const inputClass = "bg-input border border-border text-foreground rounded-xl px-4 py-3 w-full focus:outline-none focus:border-purple-500 transition-colors placeholder:text-dim";

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        <section className="relative overflow-hidden mb-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center py-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">Get In Touch</div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6"><span className="text-gradient">Contact</span> Us</h1>
            <p className="text-secondary text-lg max-w-2xl mx-auto">Have questions, suggestions, or want to plan a private event? We would love to hear from you.</p>
          </div>
        </section>

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <div className="glass-card rounded-3xl p-8 md:p-10">
                <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-muted">Full Name</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required className={inputClass} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-muted">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="your@email.com" required className={inputClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-muted">Phone</label>
                      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 00000 00000" className={inputClass} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-muted">Subject</label>
                      <select name="subject" value={formData.subject} onChange={handleChange} required className="bg-input border border-border text-foreground rounded-xl px-4 py-3 w-full focus:outline-none focus:border-purple-500 transition-colors appearance-none">
                        <option value="" className="bg-surface text-foreground">Select a subject</option>
                        <option value="general" className="bg-surface text-foreground">General Inquiry</option>
                        <option value="booking" className="bg-surface text-foreground">Private Event Booking</option>
                        <option value="feedback" className="bg-surface text-foreground">Feedback</option>
                        <option value="collab" className="bg-surface text-foreground">Collaboration</option>
                        <option value="support" className="bg-surface text-foreground">Support</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-muted">Message</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows="5" placeholder="Tell us what you need..." required className={`${inputClass} resize-none`} />
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 text-lg">Send Message</button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((info, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-600/10 flex items-center justify-center text-purple-400 shrink-0">{info.icon}</div>
                  <div>
                    <h3 className="font-bold text-sm mb-1">{info.title}</h3>
                    <p className="text-secondary text-sm leading-relaxed">{info.detail}</p>
                  </div>
                </div>
              ))}
              <div className="glass-card rounded-2xl overflow-hidden h-64">
                <div className="w-full h-full bg-card flex items-center justify-center">
                  <div className="text-center text-dim">
                    <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    <p className="text-sm">Mall Road, Shimla</p>
                  </div>
                </div>
              </div>
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-bold mb-4">Follow Us</h3>
                <div className="flex flex-wrap gap-3">
                  {['Instagram', 'Facebook', 'Twitter', 'YouTube'].map((platform) => (
                    <a key={platform} href="#" className="px-4 py-2 rounded-xl bg-card hover:bg-purple-600/20 text-secondary hover:text-purple-400 text-sm transition-all duration-300">{platform}</a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
