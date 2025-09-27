import React, { useState } from 'react';
import { Menu, X, User, Wallet } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const connectWallet = async () => {
    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum !== 'undefined') {
        // Request account access
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        });
        
        if (accounts.length > 0) {
          setIsWalletConnected(true);
        }
      } else {
        alert('MetaMask is not installed. Please install MetaMask to connect your wallet.');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      // Check if user rejected the connection request
      if (error.code === 4001) {
        alert('Connection request was rejected. Please try again and approve the connection to continue.');
      } else {
        alert('Failed to connect to MetaMask. Please try again.');
      }
    }
  };

  return (
    <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-coral-500 to-teal-500 bg-clip-text text-transparent">
              ANNMACO
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-700 hover:text-coral-500 transition-colors">Services</a>
            <a href="#providers" className="text-gray-700 hover:text-coral-500 transition-colors">Providers</a>
            <a href="#how-it-works" className="text-gray-700 hover:text-coral-500 transition-colors">How It Works</a>
            <a href="#about" className="text-gray-700 hover:text-coral-500 transition-colors">About</a>
          </nav>

          {/* Wallet & Auth */}
          <div className="hidden md:flex items-center space-x-4">
            {!isWalletConnected ? (
              <>
                <button
                  onClick={connectWallet}
                  className="flex items-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-all duration-300 transform hover:scale-105"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Connect Wallet</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
                  <User className="w-4 h-4" />
                  <span>Login</span>
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <span className="text-sm text-gray-700">0x1234...5678</span>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-4">
            <a href="#services" className="block text-gray-700 hover:text-coral-500">Services</a>
            <a href="#providers" className="block text-gray-700 hover:text-coral-500">Providers</a>
            <a href="#how-it-works" className="block text-gray-700 hover:text-coral-500">How It Works</a>
            <a href="#about" className="block text-gray-700 hover:text-coral-500">About</a>
            <div className="pt-4 border-t">
              <button
                onClick={connectWallet}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-full mb-2"
              >
                <Wallet className="w-4 h-4" />
                <span>Connect Wallet</span>
              </button>
              <button className="w-full flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-full">
                <User className="w-4 h-4" />
                <span>Login</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;