import React from 'react';
import { CheckCircle, X } from 'lucide-react';
import Button from '../components/Button';

const Membership: React.FC = () => {
  const benefits = [
    "2 Professional Cleanings per year",
    "2 Comprehensive Exams per year",
    "All necessary X-Rays included",
    "15% Discount on Restorative procedures",
    "Emergency Consultation fee waived",
    "No annual maximums",
    "No waiting periods"
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="bg-brand-teal py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Preferred Patient Program</h1>
          <p className="text-xl text-teal-50 max-w-2xl mx-auto">
            Affordable, high-quality dental care for you and your family—without the hassle of insurance.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* Plan Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 relative">
            <div className="bg-brand-navy p-8 text-center text-white">
              <h2 className="text-2xl font-bold mb-2">Annual Membership</h2>
              <div className="text-5xl font-bold mb-2 font-serif">$399<span className="text-lg font-sans font-normal opacity-70">/yr</span></div>
              <p className="opacity-80 text-sm">Save over $300 compared to standard pricing</p>
            </div>
            <div className="p-8 md:p-12 bg-brand-bg">
              <ul className="space-y-4">
                {benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-brand-teal shrink-0" />
                    <span className="text-brand-navy font-medium text-lg">{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button to="/contact" variant="primary" fullWidth className="text-lg">
                  Enroll Now
                </Button>
                <p className="text-center text-xs text-brand-gray mt-4">
                  * Pricing subject to change. Contact office for family plan rates.
                </p>
              </div>
            </div>
          </div>

          {/* Comparison */}
          <div className="lg:pl-10 space-y-10">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">Why Choose Our Membership?</h2>
              <p className="text-brand-gray text-lg leading-relaxed mb-6">
                Dental insurance often dictates what treatment you can have. Our PPP puts the decision back in your hands, ensuring you get the care you actually need, not just what an insurance company approves.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-green-100 p-2 rounded-full text-green-600 shrink-0"><CheckCircle className="w-6 h-6"/></div>
                <div>
                  <h3 className="font-bold text-brand-navy text-lg">Immediate Coverage</h3>
                  <p className="text-brand-gray">No waiting periods. Sign up and start saving on your very first visit.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-green-100 p-2 rounded-full text-green-600 shrink-0"><CheckCircle className="w-6 h-6"/></div>
                <div>
                  <h3 className="font-bold text-brand-navy text-lg">No Hidden Fees</h3>
                  <p className="text-brand-gray">Transparent pricing on all procedures. You'll always know the cost upfront.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-red-100 p-2 rounded-full text-red-600 shrink-0"><X className="w-6 h-6"/></div>
                <div>
                  <h3 className="font-bold text-brand-navy text-lg">Unlike Traditional Insurance</h3>
                  <p className="text-brand-gray">No deductibles, no annual maximums, no denied claims, and no insurance paperwork.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Membership;