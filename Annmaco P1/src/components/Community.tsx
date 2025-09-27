import React from 'react';
import { Instagram, MessageCircle, Twitter, Scissors, Palette, Heart } from 'lucide-react';

const Community: React.FC = () => {
  const testimonials = [
    {
      name: 'Adaeze O.',
      service: 'Hair Styling',
      rating: 5,
      text: 'Amazing experience! The hairstylist was professional and the KA1 payment made everything so smooth and secure.',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg'
    },
    {
      name: 'Michael K.',
      service: 'Home Repairs',
      rating: 5,
      text: 'Fixed my electrical issues perfectly. Love how the escrow system protected both of us throughout the job.',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg'
    },
    {
      name: 'Fatima A.',
      service: 'Fashion Design',
      rating: 5,
      text: 'My custom dress was exactly what I dreamed of! The blockchain verification gave me confidence in choosing the right designer.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg'
    }
  ];

  const socialStats = [
    { platform: 'Instagram', followers: '25K+', icon: Instagram, color: 'from-pink-400 to-rose-500' },
    { platform: 'WhatsApp', followers: '10K+', icon: MessageCircle, color: 'from-green-400 to-emerald-500' },
    { platform: 'Twitter', followers: '15K+', icon: Twitter, color: 'from-blue-400 to-indigo-500' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-coral-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Community & Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers and talented providers in our growing community
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-coral-500">{testimonial.service}</p>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-lg">★</span>
                  ))}
                </div>
              </div>
              <blockquote className="text-gray-600 italic">
                "{testimonial.text}"
              </blockquote>
            </div>
          ))}
        </div>

        {/* Social Media Banner */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Follow Our Craft-Inspired Journey
            </h3>
            <p className="text-gray-600">
              See amazing transformations, get inspired, and connect with our community
            </p>
          </div>

          {/* Social Stats */}
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            {socialStats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white hover:shadow-lg transition-all duration-300 group cursor-pointer"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.followers}</div>
                <div className="text-gray-600">{stat.platform}</div>
              </div>
            ))}
          </div>

          {/* Craft Icons */}
          <div className="flex justify-center items-center space-x-8 text-gray-400">
            <Scissors className="w-8 h-8 hover:text-coral-500 transition-colors cursor-pointer" />
            <div className="w-1 h-8 bg-gray-200"></div>
            <Palette className="w-8 h-8 hover:text-teal-500 transition-colors cursor-pointer" />
            <div className="w-1 h-8 bg-gray-200"></div>
            <Heart className="w-8 h-8 hover:text-pink-500 transition-colors cursor-pointer" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;