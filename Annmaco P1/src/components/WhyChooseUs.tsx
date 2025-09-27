import React from 'react';
import { Shield, DollarSign, Star, MapPin, Camera, Award } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Vetted Professionals',
      description: 'All providers undergo thorough background checks and skill verification',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'No hidden fees. See exact costs upfront with blockchain-secured escrow',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      icon: Star,
      title: 'Satisfaction Guarantee',
      description: '100% satisfaction or your money back through smart contract protection',
      color: 'from-gold-400 to-yellow-500'
    },
    {
      icon: MapPin,
      title: 'On-Site & In-Shop',
      description: 'Choose between convenient home visits or professional studio settings',
      color: 'from-coral-400 to-pink-500'
    },
    {
      icon: Camera,
      title: 'Verified Portfolios',
      description: 'Browse real work samples and customer reviews before booking',
      color: 'from-purple-400 to-violet-500'
    },
    {
      icon: Award,
      title: 'On-Chain Reputation',
      description: 'Immutable ratings and achievements stored on Reef blockchain',
      color: 'from-teal-400 to-cyan-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose ANNMACO?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine traditional craftsmanship with cutting-edge Web3 technology to deliver unmatched quality and security
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <div className="w-full h-full bg-gradient-to-br from-current to-transparent rounded-full transform translate-x-8 -translate-y-8"></div>
              </div>

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Indicator */}
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Trusted by Thousands
            </h3>
            <p className="text-gray-600">Join our growing community of satisfied customers</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-coral-500 mb-2">10,000+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-teal-500 mb-2">2,500+</div>
              <div className="text-gray-600">Verified Providers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-500 mb-2">50,000+</div>
              <div className="text-gray-600">Jobs Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold-500 mb-2">4.9★</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;