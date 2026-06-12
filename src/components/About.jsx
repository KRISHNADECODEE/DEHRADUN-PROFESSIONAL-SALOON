import React from 'react';
import { motion } from 'framer-motion';

const FlowerArt = () => (
  <svg 
    viewBox="0 0 200 300" 
    className="absolute -left-10 lg:-left-20 top-0 w-64 lg:w-96 h-auto stroke-[#c2847a] opacity-30 z-0 pointer-events-none"
    fill="none" 
    strokeWidth="0.5"
  >
    {/* Abstract Peony/Rose Outline */}
    <path d="M100 80 C 70 50, 40 90, 80 120 C 60 140, 80 170, 110 140 C 140 170, 170 140, 140 110 C 170 80, 130 50, 100 80 Z" />
    <path d="M100 90 C 80 70, 60 100, 90 120 C 80 135, 95 155, 110 135 C 130 155, 150 130, 130 110 C 150 90, 120 70, 100 90 Z" />
    <path d="M100 100 C 90 85, 75 105, 95 120 C 90 130, 100 145, 110 130 C 120 145, 135 125, 125 110 C 135 95, 110 85, 100 100 Z" />
    {/* Stem and Leaves */}
    <path d="M110 140 Q 100 200 120 280" />
    <path d="M105 180 Q 70 170 60 140 Q 80 160 105 180 Z" />
    <path d="M110 220 Q 150 210 160 180 Q 140 200 110 220 Z" />
  </svg>
);

export default function About() {
  const textRevealVariants = {
    hidden: { y: "100%" },
    visible: { y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-white text-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Side: Organic Image + Flower */}
          <div className="w-full lg:w-1/2 relative flex justify-center py-10">
            <motion.div 
              initial={{ opacity: 0, rotate: -10 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute -left-10 lg:-left-20 top-0 w-64 lg:w-96"
            >
               <FlowerArt />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md aspect-[4/3]"
            >
              <div 
                className="w-full h-full overflow-hidden shadow-2xl relative"
                style={{ 
                  borderRadius: '41% 59% 45% 55% / 41% 41% 59% 59%',
                  transition: 'border-radius 3s ease-in-out'
                }}
              >
                <img 
                  src="/images/bridal_service.png" 
                  alt="Salon Excellence" 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-1000" 
                />
              </div>
              
              <div 
                className="absolute -inset-4 bg-[#f4ece3] -z-10 animate-[spin_20s_linear_infinite]"
                style={{ borderRadius: '55% 45% 59% 41% / 59% 59% 41% 41%' }}
              ></div>
            </motion.div>
          </div>

          {/* Right Side: Text Reveal */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
            }}
            className="w-full lg:w-1/2"
          >
            <motion.div className="overflow-hidden mb-8">
              <motion.h2 
                variants={textRevealVariants}
                className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#c9a050] font-normal leading-tight"
              >
                The MT Salon<br />Dehradun
              </motion.h2>
            </motion.div>
            
            <motion.div className="overflow-hidden mb-6">
              <motion.p 
                variants={textRevealVariants}
                className="font-sans text-[15px] text-gray-800 leading-relaxed"
              >
                Welcome to MT Unisex Salon, proudly recognized as the best salon in Dehradun for our exceptional beauty services. We take pride in providing a wide range of services designed to meet your every beauty requirement. 
              </motion.p>
            </motion.div>
            
            <motion.div className="overflow-hidden mb-10">
              <motion.p 
                variants={textRevealVariants}
                className="font-sans text-[15px] text-gray-800 leading-relaxed"
              >
                From bridal makeup and hairstyling to nail extensions and skincare, our professionals are committed to offering personalized and luxury experiences. Led by our master stylists, we bring you the finest artistry in Dehradun, ensuring every special day becomes unforgettable. MT Salon is more than just a salon—it is your doorway to beauty, elegance, and transformations.
              </motion.p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
