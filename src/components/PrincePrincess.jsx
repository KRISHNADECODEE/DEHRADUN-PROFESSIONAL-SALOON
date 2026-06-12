import React from 'react';
import { motion } from 'framer-motion';

const FemaleSilhouette = () => (
  <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[#c9a050] shadow-[0_0_15px_rgba(201,160,80,0.3)]">
    <img src="/images/princess_service.png" alt="Princess Profile" className="w-full h-full object-cover" />
  </div>
);

const MaleSilhouette = () => (
  <div className="w-28 h-28 mx-auto mb-6 rounded-full overflow-hidden border-2 border-[#c9a050] shadow-[0_0_15px_rgba(201,160,80,0.3)]">
    <img src="/images/prince_service.png" alt="Prince Profile" className="w-full h-full object-cover" />
  </div>
);

export default function PrincePrincess({ onBookOpen }) {
  return (
    <section className="py-32 relative bg-[#111] text-white overflow-hidden">
      
      {/* Background Geometric Shapes (Mimicking Screenshot 45) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        {/* Large intersecting dark triangles */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#1a1a1a]" style={{ clipPath: 'polygon(0 0, 50% 0, 0 100%)' }}></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[#0a0a0a]" style={{ clipPath: 'polygon(100% 0, 100% 100%, 30% 100%)' }}></div>
        
        {/* Gold Lines */}
        <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a050] to-transparent transform -rotate-12"></div>
        <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#c9a050] to-[#c9a050] transform rotate-45 translate-x-1/4"></div>
        <div className="absolute bottom-1/4 right-0 w-1/2 h-[1px] bg-[#c9a050] transform -rotate-45"></div>

        {/* Dotted Grid Pattern Overlay on Right */}
        <div 
          className="absolute right-0 top-0 w-1/3 h-full opacity-30"
          style={{ backgroundImage: 'radial-gradient(#c9a050 2px, transparent 2px)', backgroundSize: '15px 15px' }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 text-center"
        >
          
          {/* Princess Services */}
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="flex flex-col items-center justify-center"
          >
            <motion.div 
              variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { type: "spring", stiffness: 200 } } }}
              whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}
            >
              <FemaleSilhouette />
            </motion.div>
            
            <motion.div className="overflow-hidden mb-6">
              <motion.h3 
                variants={{ hidden: { y: "100%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
                className="font-serif text-3xl font-normal tracking-wide"
              >
                Princess Services
              </motion.h3>
            </motion.div>
            
            <motion.div className="overflow-hidden mb-8 max-w-sm">
              <motion.p 
                variants={{ hidden: { y: "100%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
                className="font-sans text-[14px] text-gray-300 leading-relaxed"
              >
                Because you deserve to feel like royalty every day! Princess services for the princess in you
              </motion.p>
            </motion.div>
            
            <motion.button 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
              onClick={onBookOpen}
              className="px-8 py-3 bg-gradient-to-r from-[#e6c17a] to-[#b68c3e] text-black font-sans text-sm font-bold rounded-full hover:shadow-[0_0_15px_rgba(201,160,80,0.5)] transition-all duration-300"
            >
              Check now
            </motion.button>
          </motion.div>

          {/* Prince Services */}
          <motion.div 
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="flex flex-col items-center justify-center"
          >
            <motion.div 
              variants={{ hidden: { scale: 0 }, visible: { scale: 1, transition: { type: "spring", stiffness: 200 } } }}
              whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}
            >
              <MaleSilhouette />
            </motion.div>
            
            <motion.div className="overflow-hidden mb-6">
              <motion.h3 
                variants={{ hidden: { y: "100%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
                className="font-serif text-3xl font-normal tracking-wide"
              >
                Prince Services
              </motion.h3>
            </motion.div>
            
            <motion.div className="overflow-hidden mb-8 max-w-sm">
              <motion.p 
                variants={{ hidden: { y: "100%" }, visible: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
                className="font-sans text-[14px] text-gray-300 leading-relaxed"
              >
                Gentlemen, discover your inner prince with Vanity Services. Where grooming meets the majesty.
              </motion.p>
            </motion.div>
            
            <motion.button 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
              onClick={onBookOpen}
              className="px-8 py-3 bg-gradient-to-r from-[#e6c17a] to-[#b68c3e] text-black font-sans text-sm font-bold rounded-full hover:shadow-[0_0_15px_rgba(201,160,80,0.5)] transition-all duration-300"
            >
              Check now
            </motion.button>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
