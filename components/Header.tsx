import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, CONTACT_INFO } from '../constants';
import Button from './Button';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center text-white font-bold text-2xl group-hover:bg-brand-navy transition-colors">
              LA
            </div>
            <div className={`flex flex-col leading-tight ${isScrolled ? 'text-brand-navy' : 'text-brand-navy lg:text-slate-800'}`}>
              <span className="font-serif font-bold text-xl tracking-tight">Dental Clinic</span>
              <span className="text-xs font-sans tracking-widest uppercase opacity-80">Los Angeles</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              !item.isButton && (
                <Link 
                  key={item.path} 
                  to={item.path}
                  className={`text-sm font-medium hover:text-brand-teal transition-colors ${location.pathname === item.path ? 'text-brand-teal' : 'text-brand-gray'}`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* CTA & Phone */}
          <div className="hidden md:flex items-center gap-4">
            <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g,'')}`} className="flex items-center gap-2 text-brand-navy font-semibold hover:text-brand-teal transition-colors">
              <Phone className="w-4 h-4" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            <Button to="/contact" variant="primary" className="!py-2 !px-4 !text-sm !rounded-lg">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-brand-navy hover:bg-slate-100 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 md:hidden flex flex-col p-4 animate-in slide-in-from-top-5 duration-200">
          {NAV_ITEMS.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className={`p-4 text-lg font-medium border-b border-slate-50 last:border-0 ${item.isButton ? 'text-brand-teal font-bold' : 'text-slate-600'}`}
            >
              {item.label}
            </Link>
          ))}
          <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g,'')}`} className="p-4 flex items-center gap-3 text-brand-navy font-bold border-t border-slate-100">
            <Phone className="w-5 h-5" />
            Call {CONTACT_INFO.phone}
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;