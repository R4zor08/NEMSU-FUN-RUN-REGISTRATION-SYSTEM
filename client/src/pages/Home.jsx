import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Calendar, Clock, MapPin, Footprints, Check } from 'lucide-react';

export function Home() {
  const heroStats = [
    { label: 'Expected Runners', value: '1,000+' },
    { label: 'Race Categories', value: '3 Distances' },
    { label: 'Charity Mission', value: 'Community First' },
  ];

  const categories = [
    { category: '3K', price: 350, desc: 'Perfect for beginners and families', popular: false },
    { category: '5K', price: 450, desc: 'For casual runners looking for a challenge', popular: true },
    { category: '10K', price: 550, desc: 'For experienced runners and athletes', popular: false },
  ];

  return (
    <div className="min-h-screen">
      <section className="hero-glow relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 py-20 md:py-32">
        <div className="pointer-events-none absolute -left-20 top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.15),transparent_35%),radial-gradient(circle_at_75%_10%,rgba(79,140,255,0.25),transparent_30%)]" />
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-7">
              <div className="inline-flex items-center space-x-3 rounded-full border border-white/20 bg-white/5 px-4 py-2">
                <img src="/images/nemsu logo.jpg" alt="NEMSU Logo" className="h-10 w-10 rounded-full ring-2 ring-primary/30" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-100">NEMSU Fun Run 2025</h2>
              </div>
              <h1 className="text-gradient text-4xl md:text-6xl font-black leading-tight tracking-tight">
                Chase the Sunrise,<br />
                Run with Purpose
              </h1>
              <p className="max-w-xl text-lg text-blue-100/90">
                Join North Eastern Mindanao State University's annual fun run event and be part of something meaningful.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/login">
                  <Button size="lg" className="shadow-xl shadow-primary/35">Join the Fun Run</Button>
                </Link>
                <Link to="/about">
                  <Button size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/15">Learn More</Button>
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div key={stat.label} className="surface-glass soft-shadow rounded-xl px-4 py-3">
                    <p className="text-lg font-bold text-white">{stat.value}</p>
                    <p className="text-xs uppercase tracking-wider text-blue-100/75">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <img src="/images/home.jpg" alt="Fun Run" className="max-w-full h-auto rounded-3xl border border-white/15 shadow-2xl shadow-blue-900/40 ring-1 ring-white/10" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">Event Details</h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Everything you need for race day, from assembly to route categories.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Calendar, title: 'Date', value: 'June 15, 2025' },
              { icon: Clock, title: 'Time', value: '5:00 AM Assembly' },
              { icon: MapPin, title: 'Location', value: 'NEMSU Campus, Surigao del Sur' },
              { icon: Footprints, title: 'Categories', value: '3K, 5K, and 10K' },
            ].map((item, idx) => (
              <div key={idx} className="surface-glass soft-shadow group rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/35">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/15 transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">Race Categories</h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Choose the category that best fits your fitness level and goals
          </p>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
            {categories.map((item) => (
              <div
                key={item.category}
                className={`surface-glass soft-shadow relative overflow-hidden rounded-2xl ${
                  item.popular ? 'border-primary/60 ring-1 ring-primary/40' : 'border-white/10'
                }`}
              >
                {item.popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-center">
                  <h3 className="text-2xl font-bold text-white">{item.category} Fun Run</h3>
                </div>
                <div className="p-6">
                  <div className="mb-1 text-center text-4xl font-black">₱{item.price}</div>
                  <p className="mb-6 text-center text-sm text-muted-foreground">{item.desc}</p>
                  <ul className="mb-6 space-y-3">
                    {['Race bib with timing chip', 'Event t-shirt', 'Finisher medal', 'Refreshments'].map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-blue-400 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/login" className="block">
                    <Button className="w-full">{item.popular ? 'Choose 5K' : 'Register'}</Button>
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
