
import React, { useState, useEffect } from 'react';
import { CheckCircle2, ShieldCheck, Zap, ArrowRight, Star } from 'lucide-react';

const Pricing: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(3600 * 2); // 2 hours

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="pt-32 pb-24 bg-brand-bg px-4 min-h-screen">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl mb-6 text-brand-navy">Invest in Your Career</h1>
        <p className="text-xl text-gray-600">The most affordable way to get guaranteed interview calls.</p>
      </div>

      <div className="max-w-xl mx-auto">
        <div className="relative">
          {/* Discount Badge */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-10 bg-brand-gold text-brand-navy font-bold px-8 py-2 rounded-full shadow-lg border-4 border-brand-bg">
            85% OFF - TODAY ONLY
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border-2 border-brand-royal relative overflow-hidden">
            {/* Countdown Timer */}
            <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-10 flex items-center justify-between">
              <span className="text-sm font-bold text-red-600 uppercase flex items-center">
                <Zap size={16} className="mr-2" /> Offer Ends In:
              </span>
              <span className="text-xl font-mono font-black text-red-600">{formatTime(timeLeft)}</span>
            </div>

            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-brand-royal uppercase tracking-widest mb-4">LinkedIn Job Hunt Kickstart</h2>
              <div className="flex items-baseline justify-center gap-4">
                <span className="text-6xl font-black text-brand-navy">₹699</span>
                <span className="text-2xl text-gray-400 line-through">₹4,999</span>
              </div>
              <p className="text-sm text-gray-500 mt-2">One-time payment. Lifetime value.</p>
            </div>

            <div className="space-y-6 mb-12">
              {[
                "Guaranteed 1+ Interview Call in 15 Days",
                "Professional Resume Makeover (ATS-Friendly)",
                "LinkedIn Profile Optimization (Premium Look)",
                "HR Direct Outreach Strategy & Templates",
                "1-on-1 Personalized Guidance Session",
                "WhatsApp Community & 24/7 Support",
                "100% Refund Guarantee Policy"
              ].map((feature, i) => (
                <div key={i} className="flex items-start">
                  <div className="mt-1 mr-4 bg-green-100 p-1 rounded-full">
                    <CheckCircle2 size={18} className="text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full bg-brand-royal hover:bg-blue-600 text-white font-extrabold text-xl py-6 rounded-2xl shadow-xl hover:shadow-brand-royal/30 transition-all flex items-center justify-center group mb-6"
            >
              Enroll Now - Get Started <ArrowRight size={24} className="ml-3 group-hover:translate-x-2 transition-transform" />
            </a>

            <div className="flex items-center justify-center space-x-6 text-gray-500">
               <div className="flex items-center text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck size={16} className="text-brand-gold mr-1" /> Secure Payment
               </div>
               <div className="flex items-center text-xs font-bold uppercase tracking-wider">
                  <Star size={16} className="text-brand-gold mr-1" fill="#F5B700" /> 4.9/5 Rating
               </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
           <div className="flex items-center space-x-4 mb-6">
              <img src="https://picsum.photos/100/100?person=1" alt="Student" className="w-16 h-16 rounded-full" />
              <div>
                 <p className="font-bold">"Best ₹699 I've ever spent!"</p>
                 <p className="text-sm text-gray-500">Sneha K., Placed at Wipro</p>
              </div>
           </div>
           <p className="text-gray-600 text-sm leading-relaxed">
             "I was skeptical because of the low price, but the quality of service is top-notch. The resume change alone made such a huge difference."
           </p>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
