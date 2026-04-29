import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const { isAuthenticated, logout, isAdmin, isParticipant } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/events', label: 'Events' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/75 backdrop-blur-xl supports-[backdrop-filter]:bg-slate-950/55">
      <div className="container mx-auto px-4">
        <div className="flex h-18 items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <img src="/images/nemsu logo.jpg" alt="NEMSU Logo" className="h-10 w-10 rounded-full ring-2 ring-primary/35" />
            <span className="text-lg font-semibold tracking-tight md:text-xl">NEMSU Fun Run</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-white ${
                  isActive(link.path) ? 'text-white' : 'text-muted-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link to="/admin-dashboard">
                  <Button variant="outline" size="sm" className="border-white/20 bg-white/5 hover:bg-white/10">Dashboard</Button>
                  </Link>
                )}
                {isParticipant && (
                  <Link to="/participant-dashboard">
                  <Button variant="outline" size="sm" className="border-white/20 bg-white/5 hover:bg-white/10">Dashboard</Button>
                  </Link>
                )}
              <Button variant="outline" size="sm" className="border-white/20 bg-white/5 hover:bg-white/10" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm" className="text-slate-100 hover:bg-white/10">Login</Button>
                </Link>
                <Link to="/login">
                  <Button size="sm" className="shadow-lg shadow-primary/30">Register</Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden rounded-md p-1.5 text-slate-100 hover:bg-white/10"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="surface-glass soft-shadow md:hidden mb-4 space-y-4 rounded-xl px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block text-sm font-medium transition-colors hover:text-primary ${
                  isActive(link.path) ? 'text-primary' : 'text-muted-foreground'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="space-y-2 border-t border-white/10 pt-4">
              {isAuthenticated ? (
                <>
                  {isAdmin && (
                    <Link to="/admin-dashboard" className="block" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">Dashboard</Button>
                    </Link>
                  )}
                  {isParticipant && (
                    <Link to="/participant-dashboard" className="block" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" size="sm" className="w-full">Dashboard</Button>
                    </Link>
                  )}
                  <Button variant="outline" size="sm" className="w-full" onClick={logout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" className="block" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full">Login</Button>
                  </Link>
                  <Link to="/login" className="block" onClick={() => setMobileMenuOpen(false)}>
                    <Button size="sm" className="w-full">Register</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
