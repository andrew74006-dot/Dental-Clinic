import React from 'react';
import { DOCTORS } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-brand-bg py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-navy mb-6">Our Story</h1>
          <p className="text-xl text-brand-gray max-w-2xl mx-auto">
            A family-run practice founded on the principles of biomimetic preservation and patient-first care.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div className="order-2 md:order-1">
            <img 
              src="https://picsum.photos/seed/clinicInterior/800/600" 
              alt="LA Dental Clinic Interior" 
              className="rounded-2xl shadow-xl"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <h2 className="text-3xl font-serif font-bold text-brand-navy">Modern Care, Traditional Values</h2>
            <p className="text-brand-gray leading-relaxed">
              At LA Dental Clinic, founded by sisters Dr. Arezoo and Dr. Azy Nasiry, we believe dentistry is more than just fixing teeth—it's about restoring confidence and health.
            </p>
            <p className="text-brand-gray leading-relaxed">
              We specialize in <strong>Biomimetic Dentistry</strong>, an approach that mimics nature to preserve as much of your natural tooth structure as possible. Combined with our faculty experience at UCLA, we bring academic rigor and artistic precision to every procedure.
            </p>
          </div>
        </div>

        {/* Doctors */}
        <h2 className="text-3xl font-serif font-bold text-brand-navy text-center mb-12">Meet Our Founders</h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-20">
          {DOCTORS.map((doc, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-100">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-brand-navy mb-2">{doc.name}</h3>
                <p className="text-brand-teal font-medium mb-4">{doc.role}</p>
                <p className="text-brand-gray text-sm leading-relaxed">{doc.bio}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default About;