
import React, { useState, useEffect } from 'react';
import { X, Zap, Rocket, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ExitIntentPopup: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-navy/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative overflow-hidden p-8 md:p-12 text-center">
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-6 right-6 text-gray-400 hover:text-brand-navy transition-colors"
        >
          <X size={24} />
        </button>

        <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <Zap size={40} className="text-brand-navy" />
        </div>

        <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-brand-navy mb-4">
          Wait! Don't Miss Out
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Still thinking? Get <span className="text-brand-royal font-bold">guaranteed interview calls</span> or your money back. Start your dream career today for just <span className="font-bold text-brand-navy">₹699</span>.
        </p>

        <Link
          to="/pricing"
          onClick={() => setIsVisible(false)}
          className="w-full bg-brand-royal text-white font-extrabold py-5 rounded-2xl flex items-center justify-center group hover:bg-blue-600 transition-all shadow-xl mb-6"
        >
          Claim This Offer Now <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
        </Link>

        <p className="text-sm text-gray-400 font-medium">
          Only 3 slots remaining for this week!
        </p>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
