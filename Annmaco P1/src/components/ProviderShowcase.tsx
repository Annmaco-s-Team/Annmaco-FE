import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Shield, MapPin, Camera } from 'lucide-react';

const ProviderShowcase: React.FC = () => {
  const [currentProvider, setCurrentProvider] = useState(0);

  const providers = [
    {
      id: 1,
      name: 'Adunni Fashions',
      specialty: 'Expert Tailor & Designer',
      location: 'Lagos, Nigeria',
      rating: 4.9,
      reviews: 127,
      image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
      verified: true,
      portfolio: [
        'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg',
        'https://images.pexels.com/photos/5480827/pexels-photo-5480827.jpeg',
        'https://images.pexels.com/photos/7679734/pexels-photo-7679734.jpeg'
      ],
      tagline: 'Bringing your fashion dreams to life with precision and style'
    },
    {
      id: 2,
      name: 'Beauty by Kemi',
      specialty: 'Makeup Artist & Hair Stylist',
      location: 'Abuja, Nigeria',
      rating: 5.0,
      reviews: 89,
      image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg',
      avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
      verified: true,
      portfolio: [
        'https://images.pexels.com/photos/2697787/pexels-photo-2697787.jpeg',
        'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg',
        'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg'
      ],
      tagline: 'Enhancing natural beauty with artistry and care'
    },
    {
      id: 3,
      name: 'Master Craftsman Ojo',
      specialty: 'Home Repairs & Renovation',
      location: 'Ibadan, Nigeria',
      rating: 4.8,
      reviews: 156,
      image: 'https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg',
      avatar: 'https://images.pexels.com/photos/1553783/pexels-photo-1553783.jpeg',
      verified: true,
      portfolio: [
        'https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg',
        'https://images.pexels.com/photos/1435706/pexels-photo-1435706.jpeg',
        'https://images.pexels.com/photos/5835012/pexels-photo-5835012.jpeg'
      ],
      tagline: 'Building quality into every project with 15+ years experience'
    },
    {
      id: 4,
      name: 'Zen Wellness Spa',
      specialty: 'Therapeutic Massage & Wellness',
      location: 'Port Harcourt, Nigeria',
      rating: 4.9,
      reviews: 93,
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
      verified: true,
      portfolio: [
        'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg',
        'https://images.pexels.com/photos/3875076/pexels-photo-3875076.jpeg',
        'https://images.pexels.com/photos/6203525/pexels-photo-6203525.jpeg'
      ],
      tagline: 'Restoring balance and wellness through expert therapeutic touch'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProvider((prev) => (prev + 1) % providers.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextProvider = () => {
    setCurrentProvider((prev) => (prev + 1) % providers.length);
  };

  const prevProvider = () => {
    setCurrentProvider((prev) => (prev - 1 + providers.length) % providers.length);
  };

  const provider = providers[currentProvider];

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50" id="providers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Meet Our Featured Providers
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover talented professionals with verified skills and stellar reputations
          </p>
        </div>

        {/* Provider Showcase Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl mx-auto">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={provider.image}
              alt={provider.name}
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-white/95"></div>
          </div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-8 p-8 lg:p-12">
            {/* Provider Info */}
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start space-x-4">
                <div className="relative">
                  <img
                    src={provider.avatar}
                    alt={provider.name}
                    className="w-20 h-20 rounded-2xl object-cover shadow-lg"
                  />
                  {provider.verified && (
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{provider.name}</h3>
                  <p className="text-indigo-600 font-semibold mb-2">{provider.specialty}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{provider.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{provider.rating}</span>
                      <span>({provider.reviews} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tagline */}
              <blockquote className="text-lg text-gray-700 italic leading-relaxed">
                "{provider.tagline}"
              </blockquote>

              {/* Verification Badge */}
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-green-800">Blockchain Verified</div>
                    <div className="text-green-600 text-sm">On-chain reputation with proven track record</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  Book Now
                </button>
                <button className="flex-1 border-2 border-indigo-500 text-indigo-500 py-3 px-6 rounded-xl font-semibold hover:bg-indigo-50 transition-all duration-300">
                  View Portfolio
                </button>
              </div>
            </div>

            {/* Portfolio Gallery */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <Camera className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-800">Recent Work</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {provider.portfolio.map((image, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <img
                      src={image}
                      alt={`Portfolio ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                <div className="aspect-square rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-500 hover:from-indigo-100 hover:to-purple-100 hover:text-indigo-600 transition-all duration-300 cursor-pointer">
                  <div className="text-center">
                    <Camera className="w-8 h-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">View More</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-center items-center mt-8 space-x-4">
          <button
            onClick={prevProvider}
            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 transform hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          {/* Dots */}
          <div className="flex space-x-2">
            {providers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProvider(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentProvider
                    ? 'bg-indigo-500 scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextProvider}
            className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-300 transform hover:scale-110"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProviderShowcase;