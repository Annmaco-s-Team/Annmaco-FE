import React, { useEffect, useState } from 'react';
import { ArrowRight, Shield, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const heroImages = [
    'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg', // Hairdresser
    'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg', // Tailor
    'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg', // Makeup
    'https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg'  // Carpenter
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with Gradient Overlay */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt="Professional service"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-coral-500/80 via-teal-500/70 to-indigo-600/80"></div>
          </div>
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-20 w-12 h-12 bg-gold-400/30 rounded-full animate-float-delayed"></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-teal-400/20 rounded-full animate-float"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Book Skilled Hands.
          <br />
          <span className="text-gold-300">Get Premium Results.</span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
          From hairstyling to tailoring, find trusted experts near you and book instantly.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="group px-8 py-4 bg-white text-gray-900 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-xl">
            <span>Browse Services</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button className="px-8 py-4 border-2 border-white text-white rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-xl">
            Become a Provider
          </button>
        </div>

        {/* Web3 Integration Note */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mx-auto max-w-2xl border border-white/20">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Shield className="w-6 h-6 text-green-300" />
            <Zap className="w-6 h-6 text-yellow-300" />
          </div>
          <p className="text-white/90 text-lg">
            Secure payments powered by <span className="font-bold text-gold-300">KA1</span> on Reef blockchain
          </p>
          <p className="text-white/70 text-sm mt-2">
            Connect wallet or continue with email
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;