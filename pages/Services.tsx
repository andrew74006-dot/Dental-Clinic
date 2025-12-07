import React from 'react';
import { SERVICES, FAQS } from '../constants';
import Button from '../components/Button';
import { Check } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-navy text-white py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Services</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Comprehensive dental solutions customized to your unique needs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Service List */}
        <div className="space-y-20">
          {SERVICES.map((service, index) => (
            <div key={service.id} id={service.id} className={`grid md:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex items-center justify-center text-brand-teal mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-serif font-bold text-brand-navy mb-4">{service.title}</h2>
                <p className="text-brand-gray text-lg leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.details?.map((detail, i) => (
                    <li key={i} className="flex items-center gap-3 text-brand-navy font-medium">
                      <div className="bg-green-100 p-1 rounded-full text-green-600">
                        <Check className="w-4 h-4" />
                      </div>
                      {detail}
                    </li>
                  ))}
                </ul>
                <Button to="/contact" variant="primary">Book Appointment</Button>
              </div>
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <img 
                  src={`https://picsum.photos/seed/${service.id}/600/400`} 
                  alt={service.title} 
                  className="rounded-2xl shadow-xl w-full"
                />
              </div>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-brand-navy text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-brand-bg p-6 rounded-xl border border-slate-100">
                <h3 className="font-bold text-brand-navy mb-2 text-lg">{faq.question}</h3>
                <p className="text-brand-gray">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Services;