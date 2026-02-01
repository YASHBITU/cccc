
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_DATA } from '../constants';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-bg px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl mb-6 text-brand-navy">From Day One Till Offer Letter</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive services are designed to give you an unfair advantage in the crowded job market.
          </p>
        </div>

        <div className="space-y-12">
          {SERVICES_DATA.map((service, idx) => (
            <div key={service.id} className={`flex flex-col ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 bg-white p-8 md:p-16 rounded-[3rem] shadow-sm border border-gray-100`}>
              <div className="flex-1 w-full flex justify-center">
                 <div className="w-64 h-64 bg-brand-royal/5 rounded-[3rem] flex items-center justify-center transform hover:rotate-6 transition-transform">
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-32 h-32 text-brand-royal" })}
                 </div>
              </div>
              <div className="flex-1 w-full">
                <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy mb-6">{service.title}</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">{service.description}</p>
                <div className="bg-brand-royal/5 border-l-4 border-brand-royal p-6 rounded-r-2xl mb-8">
                  <h4 className="text-sm font-bold text-brand-royal uppercase tracking-widest mb-2">Key Result</h4>
                  <p className="text-xl font-bold text-brand-navy">{service.benefit}</p>
                </div>
                <Link to="/pricing" className="inline-flex items-center text-brand-royal font-bold text-lg hover:underline underline-offset-4">
                  Learn More in Pricing <ArrowRight size={20} className="ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
           <div className="bg-brand-navy text-white p-16 rounded-[4rem] shadow-3xl">
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-8">Ready to get started?</h2>
              <p className="text-xl text-gray-400 mb-12">All services are included in our single Kickstart plan.</p>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-brand-gold text-brand-navy font-black text-xl px-12 py-6 rounded-2xl hover:scale-105 transition-transform inline-block"
              >
                 Enroll for ₹699 Only
              </a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
