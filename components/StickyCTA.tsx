
import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';

const StickyCTA: React.FC = () => {
  return (
    <>
      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-6 md:bottom-8 md:right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl z-40 transition-transform hover:scale-110 flex items-center justify-center"
      >
        <MessageSquare size={28} />
      </a>

      {/* Mobile Sticky Enroll Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 line-through">₹4,999</span>
            <span className="text-xl font-bold text-brand-royal">₹699</span>
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-brand-royal text-white font-bold py-3 px-6 rounded-lg text-center active:scale-95 transition-transform"
          >
            Get Interview Calls Now
          </a>
        </div>
      </div>
    </>
  );
};

export default StickyCTA;
