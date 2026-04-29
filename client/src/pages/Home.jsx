import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Calendar, Clock, MapPin, Footprints, Check } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-20 md:py-32">
        <div className="pointer-events-none absolute -left-20 top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-3 rounded-full border border-white/20 bg-white/5 px-4 py-2">
                <img src="/images/nemsu logo.jpg" alt="NEMSU Logo" className="h-10 w-10 rounded-full ring-2 ring-primary/30" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-100">NEMSU Fun Run 2025</h2>
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                Run for a Cause,<br />
                Run with Purpose
              </h1>
              <p className="max-w-xl text-lg text-blue-100/90">
                Join North Eastern Mindanao State University's annual fun run event and be part of something meaningful.
              </p>
              <div className="flex gap-4">
                <Link to="/login">
                  <Button size="lg" className="shadow-xl shadow-primary/35">Join Now</Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/15">Learn More</Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <img src="/images/home.jpg" alt="Fun Run" className="rounded-2xl border border-white/15 shadow-2xl shadow-blue-900/40 max-w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Event Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Calendar, title: 'Date', value: 'June 15, 2025' },
              { icon: Clock, title: 'Time', value: '5:00 AM Assembly' },
              { icon: MapPin, title: 'Location', value: 'NEMSU Campus, Surigao del Sur' },
              { icon: Footprints, title: 'Categories', value: '3K, 5K, and 10K' },
            ].map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-white/10 bg-card/90 p-6 text-center shadow-lg shadow-slate-950/40 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                <div className="w-16 h-16 bg-blue-500/15 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Race Categories</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Choose the category that best fits your fitness level and goals
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { category: '3K', price: 350, desc: 'Perfect for beginners and families' },
              { category: '5K', price: 450, desc: 'For casual runners looking for a challenge' },
              { category: '10K', price: 550, desc: 'For experienced runners and athletes' },
            ].map((item) => (
              <div key={item.category} className="overflow-hidden rounded-2xl border border-white/10 bg-card/90 shadow-lg shadow-slate-950/40 backdrop-blur-sm">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-center">
                  <h3 className="text-2xl font-bold text-white">{item.category} Fun Run</h3>
                </div>
                <div className="p-6">
                  <div className="text-4xl font-bold text-center mb-2">₱{item.price}</div>
                  <p className="text-center text-muted-foreground mb-6">{item.desc}</p>
                  <ul className="space-y-3 mb-6">
                    {['Race bib with timing chip', 'Event t-shirt', 'Finisher medal', 'Refreshments'].map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-blue-400 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/login" className="block">
                    <Button className="w-full">Register</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
