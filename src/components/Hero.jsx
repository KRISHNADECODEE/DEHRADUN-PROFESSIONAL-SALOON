import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    image: '/images/salon_hero.png',
    title: "Best Salon in Dehradun",
    subtitle: "Experience luxury grooming and bespoke styling at MT Unisex Salon."
  },
  {
    image: '/images/bridal_service.png',
    title: "Bridal Excellence",
    subtitle: "Flawless HD & Airbrush bridal makeup for your special day."
  },
  {
    image: '/images/hair_service.png',
    title: "Expert Hair Color",
    subtitle: "L'Oréal Professionnel balayage and precision cuts by master stylists."
  }
];

export default function Hero({ onBookOpen }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden bg-black">
      
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${slides[current].image}')` }}
          ></div>
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/60"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full h-full flex items-center justify-center text-center px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${current}`}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2, delayChildren: 0.4 }
              },
              exit: { opacity: 0, transition: { duration: 0.5 } }
            }}
            className="max-w-4xl"
          >
            <motion.h1 
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-6"
            >
              {slides[current].title}
            </motion.h1>
            
            <motion.p 
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="font-sans text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
            >
              {slides[current].subtitle}
            </motion.p>
            
            <motion.div
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
            >
              <button onClick={onBookOpen} className="px-10 py-4 bg-gold text-black font-sans text-sm font-bold tracking-widest uppercase hover:bg-white transition-colors duration-500 shadow-xl">
                Book Appointment
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-4 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all duration-700 ease-in-out ${current === idx ? 'bg-gold w-12' : 'bg-white/30 w-2 hover:bg-white/60'}`}
          />
        ))}
      </div>

    </section>
  );
}
