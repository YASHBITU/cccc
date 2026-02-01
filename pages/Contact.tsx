
import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-bg px-4 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="font-heading font-extrabold text-4xl md:text-6xl mb-6 text-brand-navy">Let's Talk Career</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to guarantee your interview calls? Reach out directly via WhatsApp or Phone for an immediate response.
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Left Side: Major CTA */}
            <div className="bg-brand-navy p-12 text-white flex flex-col justify-center">
              <div className="mb-8">
                <span className="bg-brand-gold text-brand-navy font-bold px-4 py-1 rounded-full text-xs uppercase tracking-widest">Fastest Response</span>
              </div>
              <h2 className="text-3xl font-bold mb-6">Direct WhatsApp</h2>
              <p className="text-gray-400 mb-10 leading-relaxed text-lg">
                Most students get their doubts cleared within minutes on WhatsApp. It's the fastest way to start your 15-day journey.
              </p>
              <a 
                href="https://wa.me/919876543210" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#25D366] text-white font-black text-xl px-10 py-5 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-green-500/20 group"
              >
                <MessageCircle size={28} className="mr-3" /> Message Now <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Right Side: Other Details */}
            <div className="p-12 bg-white flex flex-col justify-center space-y-10">
              <div className="flex items-start space-x-6">
                <div className="bg-brand-bg p-4 rounded-2xl text-brand-royal">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-1">Call Support</h4>
                  <p className="text-xl font-black text-brand-navy">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="bg-brand-bg p-4 rounded-2xl text-brand-royal">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-400 uppercase text-xs tracking-widest mb-1">Headquarters</h4>
                  <p className="text-xl font-black text-brand-navy">Vikas Puri, New Delhi, India</p>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <p className="text-gray-500 text-sm font-medium">
                  Operational Hours: Mon - Sat, 10 AM to 7 PM IST
                </p>
                <p className="text-brand-royal font-bold mt-2">
                  "Your dream job doesn't wait. Neither should you."
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">© Career Craft Consultancy • Results Guaranteed</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
