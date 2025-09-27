import React from 'react';
import { Download, Smartphone, Star, Bell, CreditCard, Scissors } from 'lucide-react';

const MobileApp: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-coral-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Get the ANNMACO App
              </h2>
              <p className="text-xl text-white/90 leading-relaxed">
                Take your favorite services on-the-go. Book instantly, track your orders, and manage payments with our mobile app.
              </p>
            </div>

            {/* App Features */}
            <div className="space-y-4">
              {[
                { icon: Smartphone, text: 'One-tap booking and scheduling' },
                { icon: Bell, text: 'Real-time notifications and updates' },
                { icon: CreditCard, text: 'Seamless KA1 wallet integration' },
                { icon: Star, text: 'Rate and review your experiences' }
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white/90">{feature.text}</span>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors duration-300">
                <Download className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </button>
              <button className="flex items-center justify-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition-colors duration-300">
                <Download className="w-5 h-5" />
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Phone Frame */}
              <div className="w-72 h-[580px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                  {/* Screen Content */}
                  <div className="absolute inset-0 bg-gradient-to-br from-coral-100 to-teal-100 p-6">
                    {/* Status Bar */}
                    <div className="flex justify-between items-center text-xs text-gray-600 mb-6">
                      <span>9:41</span>
                      <span>100%</span>
                    </div>

                    {/* App Header */}
                    <div className="text-center mb-8">
                      <div className="text-2xl font-bold text-gray-900 mb-2">ANNMACO</div>
                      <div className="text-sm text-gray-600">Book Skilled Hands</div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-coral-500 rounded-2xl p-4 text-white">
                        <Scissors className="w-6 h-6 mb-2" />
                        <div className="text-sm font-semibold">Hair & Beauty</div>
                      </div>
                      <div className="bg-teal-500 rounded-2xl p-4 text-white">
                        <Star className="w-6 h-6 mb-2" />
                        <div className="text-sm font-semibold">Top Rated</div>
                      </div>
                    </div>

                    {/* Provider Cards */}
                    <div className="space-y-4">
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-coral-400 rounded-full"></div>
                          <div>
                            <div className="font-semibold text-sm">Adunni Fashions</div>
                            <div className="text-xs text-gray-500">Expert Tailor</div>
                          </div>
                        </div>
                        <div className="text-xs text-gray-600">4.9 ★ • 2.3 km away</div>
                      </div>
                      
                      <div className="bg-white rounded-xl p-4 shadow-sm">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="w-8 h-8 bg-teal-400 rounded-full"></div>
                          <div>
                            <div className="font-semibold text-sm">Beauty by Kemi</div>
                            <div className="text-xs text-gray-500">Makeup Artist</div>
                          </div>
                        </div>
                        <div className="text-xs text-gray-600">5.0 ★ • 1.8 km away</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-white/20 rounded-full animate-float"></div>
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-gold-400/30 rounded-full animate-float-delayed"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;