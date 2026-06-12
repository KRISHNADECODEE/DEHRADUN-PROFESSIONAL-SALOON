import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CategoryGrid from './components/CategoryGrid';
import PrincePrincess from './components/PrincePrincess';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleBookOpen = (serviceName = '') => {
    setSelectedService(serviceName);
    setIsBookOpen(true);
  };

  const handleBookClose = () => {
    setIsBookOpen(false);
    setSelectedService('');
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans overflow-x-hidden">
      <Navbar onBookOpen={() => handleBookOpen()} />
      
      <main>
        <Hero onBookOpen={() => handleBookOpen()} />
        <About />
        <CategoryGrid />
        <PrincePrincess onBookOpen={() => handleBookOpen()} />
        <Features />
        <Testimonials />
      </main>

      <Footer />

      <BookingModal
        isOpen={isBookOpen}
        onClose={handleBookClose}
        selectedService={selectedService}
      />
    </div>
  );
}

export default App;
