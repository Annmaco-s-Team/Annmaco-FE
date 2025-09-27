import React, { useState, useEffect } from 'react';
import { Calendar, Zap } from 'lucide-react';

const FloatingBookButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      setIsVisible(scrollTop > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button className="fixed bottom-6 right-6 z-50 group">
      <div className="relative">
        {/* Main Button */}
        <div className="w-16 h-16 bg-gradient-to-r from-coral-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-3xl animate-float">
          <Calendar className="w-7 h-7 text-white" />
        </div>

        {/* Pulse Ring */}
        <div className="absolute inset-0 w-16 h-16 bg-coral-400 rounded-full animate-ping opacity-20"></div>

        {/* Lightning Bolt Accent */}
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-gold-400 rounded-full flex items-center justify-center transform transition-all duration-300 group-hover:scale-125">
          <Zap className="w-3 h-3 text-white" />
        </div>

        {/* Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <div className="bg-gray-900 text-white px-4 py-2 rounded-lg shadow-xl whitespace-nowrap">
            Book Now - Instant Scheduling
            <div className="absolute left-full top-1/2 transform -translate-y-1/2 w-0 h-0 border-l-[8px] border-l-gray-900 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent"></div>
          </div>
        </div>
      </div>
    </button>
  );
};

export default FloatingBookButton;