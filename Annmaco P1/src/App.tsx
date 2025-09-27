import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ServicesGrid from './components/ServicesGrid';
import WhyChooseUs from './components/WhyChooseUs';
import ProviderShowcase from './components/ProviderShowcase';
import Community from './components/Community';
import MobileApp from './components/MobileApp';
import Footer from './components/Footer';
import FloatingBookButton from './components/FloatingBookButton';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <HowItWorks />
      <ServicesGrid />
      <WhyChooseUs />
      <ProviderShowcase />
      <Community />
      <MobileApp />
      <Footer />
      <FloatingBookButton />
    </div>
  );
}

export default App;