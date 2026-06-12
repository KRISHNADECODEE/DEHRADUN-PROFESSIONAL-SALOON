import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const images = [
  { src: '/images/hair_before.png', alt: 'Hair Styling', label: 'Precision Cuts' },
  { src: '/images/bridal_service.png', alt: 'Bridal Makeup', label: 'Bridal Makeovers' },
  { src: '/images/skin_service.png', alt: 'Skin Care', label: 'Aesthetics' }
];

export default function Gallery() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="gallery" className="py-32 bg-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold mb-6">Portfolio</p>
            <h2 className="font-serif text-4xl md:text-6xl text-pearl leading-tight">
              Artistry in <span className="text-gold-gradient italic">Motion</span>
            </h2>
          </motion.div>
        </div>

        {/* Elegant Slider */}
        <div className="relative aspect-[4/5] md:aspect-[21/9] overflow-hidden group">
          {images.map((img, i) => (
            <div 
              key={i}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${i === active ? 'opacity-100' : 'opacity-0'}`}
            >
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent"></div>
              <div className="absolute bottom-10 left-10">
                <p className="font-serif text-2xl md:text-4xl text-pearl">{img.label}</p>
              </div>
            </div>
          ))}

          {/* Dots */}
          <div className="absolute bottom-6 right-10 flex gap-4">
            {images.map((_, i) => (
              <button 
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === active ? 'bg-gold w-6' : 'bg-gray-600 hover:bg-gray-400'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
