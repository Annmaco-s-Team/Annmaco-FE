import React from 'react';
import { Scissors, Palette, Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-bold bg-gradient-to-r from-coral-400 to-teal-400 bg-clip-text text-transparent mb-4">
              ANNMACO
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              Connecting skilled professionals with customers through innovative Web3 technology. 
              Secure, transparent, and crafted with care.
            </p>
            
            {/* Stylized Social Icons */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-coral-500 rounded-full flex items-center justify-center hover:bg-coral-400 transition-colors cursor-pointer">
                <Scissors className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center hover:bg-teal-400 transition-colors cursor-pointer">
                <Palette className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-400 transition-colors cursor-pointer">
                <Heart className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-400 hover:text-white transition-colors">Services</a></li>
              <li><a href="#providers" className="text-gray-400 hover:text-white transition-colors">Find Providers</a></li>
              <li><a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#careers" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#faq" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#help" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-coral-400" />
              <span className="text-gray-400">hello@annmaco.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-teal-400" />
              <span className="text-gray-400">+234 900 000 0000</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-indigo-400" />
              <span className="text-gray-400">Lagos, Nigeria</span>
            </div>
          </div>
        </div>

        {/* Web3 Info */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-3">Powered by Web3</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div>
                <div className="text-coral-400 font-semibold">KA1 Stablecoin</div>
                <div className="text-gray-400">Secure payments</div>
              </div>
              <div>
                <div className="text-teal-400 font-semibold">Reef Blockchain</div>
                <div className="text-gray-400">Fast & efficient</div>
              </div>
              <div>
                <div className="text-indigo-400 font-semibold">Smart Escrow</div>
                <div className="text-gray-400">Protected transactions</div>
              </div>
              <div>
                <div className="text-gold-400 font-semibold">On-Chain Rep</div>
                <div className="text-gray-400">Verified ratings</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 ANNMACO. All rights reserved.
            </div>
            <div className="text-gray-400 text-sm">
              Built with ❤️ for skilled craftsmen and women
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;