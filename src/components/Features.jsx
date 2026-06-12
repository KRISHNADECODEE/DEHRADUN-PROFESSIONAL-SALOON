import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Droplet, Star } from 'lucide-react';

const features = [
  { icon: <Star className="w-8 h-8 text-gold group-hover:text-black transition-colors duration-500" />, title: "Expert Stylists", desc: "Master-level trained professionals" },
  { icon: <Sparkles className="w-8 h-8 text-gold group-hover:text-black transition-colors duration-500" />, title: "Premium Products", desc: "L'Oréal Professionnel & Kérastase" },
  { icon: <ShieldCheck className="w-8 h-8 text-gold group-hover:text-black transition-colors duration-500" />, title: "100% Hygienic", desc: "Autoclaved tools & strict sanitization" },
  { icon: <Droplet className="w-8 h-8 text-gold group-hover:text-black transition-colors duration-500" />, title: "Luxury Experience", desc: "Bespoke ambiance and elite care" }
];

export default function Features() {
  return (
    <section className="py-24 bg-black text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center"
        >
          {features.map((f, i) => (
            <motion.div 
              key={f.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="flex flex-col items-center group cursor-pointer"
            >
              <motion.div 
                whileHover={{ scale: 1.15, rotate: 5 }}
                className="mb-8 p-6 border border-gold/30 rounded-full group-hover:bg-gold group-hover:border-gold transition-all duration-500 relative overflow-hidden"
              >
                {/* Subtle shine effect on hover */}
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:-translate-y-full transition-transform duration-1000"></div>
                <div className="relative z-10">
                  {f.icon}
                </div>
              </motion.div>
              <h3 className="font-serif text-xl font-bold mb-3 tracking-wide">{f.title}</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
