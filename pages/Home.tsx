import React from 'react';
import { ArrowRight, Star, CheckCircle, Shield } from 'lucide-react';
import Button from '../components/Button';
import { SERVICES, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-bg">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100 rounded-bl-[100px] -z-10 hidden lg:block" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-teal/10 text-brand-teal text-sm font-semibold">
                <Star className="w-4 h-4 fill-current" />
                <span>Top-Rated Los Angeles Dentist</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-brand-navy leading-tight">
                Los Angeles Dentistry That <span className="text-brand-teal">Restores Confidence.</span>
              </h1>
              
              <p className="text-lg text-brand-gray leading-relaxed max-w-lg">
                Experience comfortable, biomimetic, and restorative care. We combine advanced technology with a gentle, personal touch to transform your smile.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button to="/contact" variant="primary">
                  Book Consultation
                </Button>
                <Button to="/services" variant="outline">
                  View Services
                </Button>
              </div>

              <div className="pt-4 flex items-center gap-6 text-sm text-brand-gray font-medium">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-brand-teal" />
                  <span>UCLA Affiliated</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-brand-gold fill-current" />
                  <span>230+ 5-Star Reviews</span>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative animate-in slide-in-from-right-10 duration-1000 delay-200">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
                <img 
                  src="https://picsum.photos/seed/dentalhero/800/800" 
                  alt="Dr. Nasiry consulting with a smiling patient" 
                  className="w-full h-full object-cover"
                />
                {/* Floating Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-white/50">
                  <div className="flex items-start gap-4">
                    <div className="bg-brand-teal/10 p-3 rounded-full text-brand-teal">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-brand-navy">Accepting New Patients</h3>
                      <p className="text-sm text-brand-gray mt-1">Join our Preferred Patient Program for affordable, insurance-free care.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brand-navy mb-4">Comprehensive Care</h2>
            <p className="text-brand-gray text-lg">From routine hygiene to complex full-mouth restoration, our expert team uses the latest biomimetic techniques.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group p-8 rounded-2xl bg-brand-bg hover:bg-white hover:shadow-xl transition-all duration-300 border border-slate-100">
                <div className="w-14 h-14 bg-brand-teal/10 rounded-xl flex items-center justify-center text-brand-teal mb-6 group-hover:bg-brand-teal group-hover:text-white transition-colors">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-3">{service.title}</h3>
                <p className="text-brand-gray mb-6 leading-relaxed">{service.description}</p>
                <Button to="/services" variant="outline" className="!py-2 !px-4 !text-sm border-slate-200 text-slate-600 hover:border-brand-teal hover:text-white">
                  Learn More
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER CTA */}
      <section className="py-20 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-6">See Real Patient Results</h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg">
            Our gallery showcases the life-changing results of our cosmetic and restorative treatments.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-video bg-slate-800 rounded-lg overflow-hidden relative group">
                <img src={`https://picsum.photos/seed/smile${i}/400/300`} alt="Smile makeover result" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-sm font-semibold">Invisalign & Whitening</p>
                </div>
              </div>
            ))}
          </div>
          <Button to="/services" variant="white">
            Explore Smile Gallery
          </Button>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brand-navy mb-4">Loved by Los Angeles</h2>
            <div className="flex justify-center items-center gap-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-6 h-6 text-brand-gold fill-current" />)}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-gold fill-current" />
                  ))}
                </div>
                <p className="text-brand-gray italic mb-6">"{t.text}"</p>
                <div className="flex justify-between items-center border-t border-slate-100 pt-4">
                  <span className="font-bold text-brand-navy">{t.name}</span>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">{t.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP BANNER */}
      <section className="py-20 bg-brand-teal text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">No Insurance? No Problem.</h2>
          <p className="text-teal-50 text-lg mb-8 max-w-2xl mx-auto">
            Join our Preferred Patient Program (PPP) and get 2 cleanings, exams, X-rays, and discounts on all treatments for one low annual fee.
          </p>
          <Button to="/membership" variant="white" className="!text-brand-teal">
            View Membership Plans
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;