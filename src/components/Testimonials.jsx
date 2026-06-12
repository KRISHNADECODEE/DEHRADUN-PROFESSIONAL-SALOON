import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, BadgeCheck } from 'lucide-react';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const reviews = [
  {
    name: 'SENKU SAIFI',
    date: '31/07/2025',
    text: 'Had a wonderful experience at The Vanity Unisex Salon, a best salon in Dehradun — professional staff and relaxing vibe made it truly special....',
    avatar: 'https://ui-avatars.com/api/?name=Senku+Saifi&background=random',
    bg: 'bg-white'
  },
  {
    name: 'TARUN SETHI',
    date: '20/07/2025',
    text: 'Wonderful experience',
    avatar: 'https://ui-avatars.com/api/?name=Tarun+Sethi&background=7CB342&color=fff',
    bg: 'bg-white'
  },
  {
    name: 'PRERNA GADVE',
    date: '20/07/2025',
    text: 'Wonderful experience.. Best services.',
    avatar: 'https://ui-avatars.com/api/?name=Prerna+Gadve&background=E91E63&color=fff',
    bg: 'bg-white'
  },
  {
    name: 'NAYAN KHANDELWAL',
    date: '16/07/2025',
    text: 'Sameer bhai give a nice haircut. Will visit again . Recommend. Good salon on main rajpur road',
    avatar: 'https://ui-avatars.com/api/?name=Nayan+Khandelwal&background=random',
    bg: 'bg-white'
  }
];

export default function Testimonials() {
  const [startIndex, setStartIndex] = useState(0);

  const prev = () => setStartIndex((s) => (s === 0 ? reviews.length - 1 : s - 1));
  const next = () => setStartIndex((s) => (s === reviews.length - 1 ? 0 : s + 1));

  const visibleReviews = [
    reviews[startIndex],
    reviews[(startIndex + 1) % reviews.length],
    reviews[(startIndex + 2) % reviews.length],
    reviews[(startIndex + 3) % reviews.length]
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#f8f1e7] text-black text-center relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        <div className="overflow-hidden mb-16">
          <motion.h2 
            initial={{ y: "100%" }} 
            whileInView={{ y: 0 }} 
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-6xl font-normal text-[#1a1a1a]"
          >
            What Clients Say
          </motion.h2>
        </div>

        <div className="relative">
          {/* Left Arrow */}
          <button onClick={prev} className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-black z-20 transition-transform hover:scale-110">
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-hidden pb-4 px-2 md:px-0">
            <AnimatePresence mode="popLayout">
              {visibleReviews.map((r, i) => (
                <motion.div
                  key={`${r.name}-${startIndex}-${i}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`bg-white rounded-xl p-6 text-left shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex-col ${i === 0 ? 'flex' : i === 1 ? 'hidden md:flex' : 'hidden lg:flex'}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <h4 className="font-sans text-xs font-bold text-gray-900">{r.name}</h4>
                        <p className="font-sans text-[10px] text-gray-400">{r.date}</p>
                      </div>
                    </div>
                    <GoogleIcon />
                  </div>

                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#FBBC05] text-[#FBBC05]" />
                    ))}
                    <BadgeCheck className="w-4 h-4 fill-[#4285F4] text-white ml-1" />
                  </div>

                  <p className="font-sans text-sm text-gray-800 leading-relaxed flex-1">
                    {r.text}
                  </p>
                  
                  {r.text.length > 100 && (
                    <button className="text-left font-sans text-xs text-gray-400 mt-2 hover:text-gray-600 transition-colors">
                      Read more
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Arrow */}
          <button onClick={next} className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:text-black z-20 transition-transform hover:scale-110">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

      </div>
    </section>
  );
}
