import React, { useState } from 'react';
import { Scissors, Paintbrush, Hammer, Sparkles, Heart, ShieldCheck, Users, Shirt, Wrench } from 'lucide-react';

const ServicesGrid: React.FC = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      icon: Scissors,
      name: 'Hair & Beauty',
      description: 'Professional styling, cuts, and treatments',
      color: 'from-coral-400 to-pink-500',
      bgColor: 'bg-coral-50',
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg'
    },
    {
      icon: Paintbrush,
      name: 'Makeup & Nails',
      description: 'Glamorous looks for any occasion',
      color: 'from-pink-400 to-rose-500',
      bgColor: 'bg-pink-50',
      image: 'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg'
    },
    {
      icon: Shirt,
      name: 'Fashion & Tailoring',
      description: 'Custom clothing and alterations',
      color: 'from-indigo-400 to-purple-500',
      bgColor: 'bg-indigo-50',
      image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg'
    },
    {
      icon: Hammer,
      name: 'Home Repairs',
      description: 'Skilled craftsmen for your home',
      color: 'from-orange-400 to-red-500',
      bgColor: 'bg-orange-50',
      image: 'https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg'
    },
    {
      icon: Sparkles,
      name: 'Event Planning',
      description: 'Make your celebrations memorable',
      color: 'from-teal-400 to-cyan-500',
      bgColor: 'bg-teal-50',
      image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg'
    },
    {
      icon: Heart,
      name: 'Wellness & Spa',
      description: 'Relaxation and rejuvenation services',
      color: 'from-green-400 to-emerald-500',
      bgColor: 'bg-green-50',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'
    },
    {
      icon: ShieldCheck,
      name: 'Security Services',
      description: 'Professional protection solutions',
      color: 'from-gray-400 to-slate-500',
      bgColor: 'bg-gray-50',
      image: 'https://images.pexels.com/photos/8728382/pexels-photo-8728382.jpeg'
    },
    {
      icon: Users,
      name: 'Personal Care',
      description: 'Dedicated care and assistance',
      color: 'from-violet-400 to-purple-500',
      bgColor: 'bg-violet-50',
      image: 'https://images.pexels.com/photos/6203525/pexels-photo-6203525.jpeg'
    },
    {
      icon: Wrench,
      name: 'Technical Services',
      description: 'Expert repairs and installations',
      color: 'from-blue-400 to-indigo-500',
      bgColor: 'bg-blue-50',
      image: 'https://images.pexels.com/photos/5835012/pexels-photo-5835012.jpeg'
    }
  ];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover skilled professionals across all service categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl ${service.bgColor} cursor-pointer transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 p-8 h-64 flex flex-col justify-between">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Text Content */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-white transition-colors duration-300">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-lg group-hover:text-white/90 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                {/* Hover Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-90 transition-all duration-300 -z-10`}></div>
              </div>

              {/* Floating Elements */}
              {hoveredService === index && (
                <>
                  <div className="absolute top-4 right-4 w-3 h-3 bg-white/30 rounded-full animate-ping"></div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-white/40 rounded-full animate-pulse"></div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Carousel Hint */}
        <div className="md:hidden text-center mt-8">
          <p className="text-gray-500 text-sm">Swipe to explore more categories</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;