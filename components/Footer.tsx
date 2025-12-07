import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Linkedin, Instagram } from 'lucide-react';
import { CONTACT_INFO, NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-teal rounded flex items-center justify-center text-white font-bold text-lg">
                LA
              </div>
              <div className="flex flex-col leading-tight text-white">
                <span className="font-serif font-bold text-lg">Dental Clinic</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-80 max-w-xs">
              Restoring confidence through biomimetic and cosmetic dentistry. Serving Los Angeles with modern care and a gentle touch.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-teal transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-teal transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-teal transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map(item => !item.isButton && (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-brand-teal transition-colors text-sm">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li><Link to="/contact" className="hover:text-brand-teal transition-colors text-sm">Emergency Care</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-brand-teal shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-brand-teal shrink-0" />
                <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g,'')}`} className="hover:text-white transition-colors">{CONTACT_INFO.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-brand-teal shrink-0" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Clinic Hours</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-teal shrink-0" />
                <div>
                  <p className="text-white">Monday</p>
                  <p>9:00 AM – 6:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 shrink-0" />
                <div>
                  <p className="text-white">Tuesday - Friday</p>
                  <p>8:00 AM – 5:00 PM</p>
                </div>
              </li>
              <li className="mt-4 text-brand-gold text-xs font-semibold uppercase tracking-wider">
                Weekend Appointments by Request
              </li>
            </ul>
          </div>

        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} LA Dental Clinic. All rights reserved. | <Link to="/privacy" className="hover:text-white">Privacy Policy</Link></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;