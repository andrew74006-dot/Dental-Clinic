import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Button from '../components/Button';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Consultation',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your request! In a real app, this would send to the clinic's backend.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-24 pb-16 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-navy mb-4">Get in Touch</h1>
          <p className="text-lg text-brand-gray">We look forward to welcoming you to our dental family.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold text-brand-navy mb-6">Request an Appointment</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-brand-navy mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none transition-all"
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none transition-all"
                    placeholder="(213) 555-0123"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none transition-all"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-navy mb-2">Service Needed</label>
                <select 
                  name="service"
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none transition-all bg-white"
                  value={formData.service}
                  onChange={handleChange}
                >
                  <option>General Consultation</option>
                  <option>Dental Cleaning</option>
                  <option>Emergency Pain</option>
                  <option>Invisalign / Cosmetic</option>
                  <option>Implants</option>
                  <option>Membership Program</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-navy mb-2">Message (Optional)</label>
                <textarea 
                  name="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-brand-teal focus:ring-1 focus:ring-brand-teal outline-none transition-all resize-none"
                  placeholder="Tell us about your dental needs or preferred appointment time..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>
              <Button type="submit" variant="primary" fullWidth>
                Submit Request
              </Button>
              <p className="text-xs text-center text-brand-gray mt-4">
                Your information is secure and HIPAA compliant.
              </p>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-10 lg:pt-12">
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-brand-navy">Contact Information</h3>
              <div className="flex items-start gap-4">
                <div className="bg-brand-teal/10 p-3 rounded-full text-brand-teal"><Phone className="w-5 h-5"/></div>
                <div>
                  <p className="font-semibold text-brand-navy">Phone</p>
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\D/g,'')}`} className="text-brand-gray hover:text-brand-teal">{CONTACT_INFO.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-teal/10 p-3 rounded-full text-brand-teal"><Mail className="w-5 h-5"/></div>
                <div>
                  <p className="font-semibold text-brand-navy">Email</p>
                  <a href={`mailto:${CONTACT_INFO.email}`} className="text-brand-gray hover:text-brand-teal">{CONTACT_INFO.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-teal/10 p-3 rounded-full text-brand-teal"><MapPin className="w-5 h-5"/></div>
                <div>
                  <p className="font-semibold text-brand-navy">Address</p>
                  <p className="text-brand-gray">{CONTACT_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-teal/10 p-3 rounded-full text-brand-teal"><Clock className="w-5 h-5"/></div>
                <div>
                  <p className="font-semibold text-brand-navy">Hours</p>
                  <p className="text-brand-gray whitespace-pre-line">{CONTACT_INFO.hours.replace(', ', '\n')}</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-slate-200 rounded-2xl h-64 w-full flex items-center justify-center relative overflow-hidden group">
              <img 
                src="https://picsum.photos/seed/map/600/300?blur=2" 
                alt="Map location" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-70 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                 <Button variant="white" className="shadow-xl" onClick={() => window.open(`https://maps.google.com/?q=${CONTACT_INFO.address}`)}>
                   Open in Google Maps
                 </Button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;