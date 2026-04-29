import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/images/nemsu logo.jpg" alt="NEMSU Logo" className="h-10 w-10 rounded-full ring-2 ring-primary/35" />
              <span className="text-lg font-bold">NEMSU Fun Run</span>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              North Eastern Mindanao State University's annual fun run event for charity and community building.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/events" className="text-muted-foreground hover:text-primary transition-colors">Events</Link></li>
              <li><Link to="/login" className="text-muted-foreground hover:text-primary transition-colors">Login</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <address className="not-italic text-sm text-muted-foreground space-y-2">
              <p>North Eastern Mindanao State University</p>
              <p>Surigao del Sur, Philippines</p>
              <p>Email: funrun@nemsu.edu.ph</p>
              <p>Phone: (+63) 945-347-7555</p>
            </address>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 NEMSU Fun Run. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
