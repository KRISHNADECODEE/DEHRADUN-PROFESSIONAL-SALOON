import React from 'react';
import { motion } from 'framer-motion';

const services = [
  { name: 'Signature Haircut', price: '₹499+', cat: 'Hair' },
  { name: 'L\'Oréal Global Color', price: '₹2999+', cat: 'Hair' },
  { name: 'Luxury Keratin/Smoothening', price: '₹3499+', cat: 'Hair' },
  { name: 'Balayage / Ombre', price: '₹3999+', cat: 'Hair' },
  { name: 'HD Bridal Makeup', price: '₹9999+', cat: 'Makeup' },
  { name: 'Airbrush Bridal Makeup', price: '₹14999+', cat: 'Makeup' },
  { name: 'HydraFacial Therapy', price: '₹1999+', cat: 'Skin' },
  { name: 'O3+ Premium Facial', price: '₹1499+', cat: 'Skin' },
];

export default function Services({ onBookOpen }) {
  return (
    <section id="services" className="py-32 bg-dark-100">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold mb-6">Service Menu</p>
            <h2 className="font-serif text-4xl md:text-6xl text-pearl leading-tight">
              The <span className="text-gold-gradient italic">Collection</span>
            </h2>
          </motion.div>
        </div>

        <div className="space-y-4">
          {services.map((svc, i) => (
            <motion.div 
              key={svc.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex justify-between items-baseline py-4 luxury-border-b group"
            >
              <div className="flex flex-col">
                <span className="font-serif text-lg md:text-xl text-pearl group-hover:text-gold transition-colors duration-300">{svc.name}</span>
                <span className="font-sans text-[10px] tracking-widest uppercase text-gray-500 mt-1">{svc.cat}</span>
              </div>
              <div className="font-sans text-sm md:text-base text-gold tracking-wider">
                {svc.price}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button onClick={() => onBookOpen()} className="px-12 py-4 luxury-border text-gold font-sans text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-dark transition-all duration-500">
            View Full Menu & Book
          </button>
        </div>

      </div>
    </section>
  );
}
