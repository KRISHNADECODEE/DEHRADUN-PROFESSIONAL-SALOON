import React from 'react';
import { motion } from 'framer-motion';
import { Scissors, Sparkles, Flower, Smile, Layers, Wand2, Gem, Heart } from 'lucide-react';

const services = [
  {
    title: 'Hair Care',
    icon: <Scissors strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "At the Best Hair Salon in Dehradun, your hair's best friend is waiting for you. From wash to style & cut to color, we treat your hair with love and creativity."
  },
  {
    title: 'Body Care',
    icon: <Heart strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "Make your skin seem more radiant again with our all-natural body care services. From waxing to de-tan, we offer the attention your body needs."
  },
  {
    title: 'Skin Care',
    icon: <Sparkles strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "Does your skin long for balance or does it want a perfect touch? Regardless of the issue, our skincare procedures are the secret to renewal."
  },
  {
    title: 'Facial Treatment',
    icon: <Smile strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "Get the best facial treatments in Dehradun to enhance the natural beauty of your skin. We provide products for both men and women."
  },
  {
    title: 'Extension',
    icon: <Layers strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "Get Dehradun's Finest Nail Extensions, Eyelash Extensions, and Hair Extensions. Transform your look instantly with our premium extensions."
  },
  {
    title: 'Makeover',
    icon: <Wand2 strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "Are you prepared to have a complete transformation? Book a makeover appointment with our expert styling team today."
  },
  {
    title: 'Bridal',
    icon: <Gem strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "Your Story of Love, Our Strokes of Magic. We specialize in HD & Airbrush Bridal makeup for your special day."
  },
  {
    title: 'Hair Treatment',
    icon: <Flower strokeWidth={1} className="w-12 h-12 text-[#c9a050] mx-auto mb-4" />,
    desc: "We provide Dehradun's best Keratin, Botox, and Spa treatments. Bring life back to your damaged tresses."
  }
];

export default function CategoryGrid() {
  return (
    <section id="services" className="py-24 bg-white text-black relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 text-center"
        >
          {services.map((svc, i) => (
            <motion.div 
              key={svc.title}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
              }}
              className="flex flex-col group cursor-pointer px-4"
            >
              <motion.div 
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="transform transition-transform duration-500"
              >
                <motion.div
                   initial={{ scale: 0 }}
                   whileInView={{ scale: 1 }}
                   transition={{ type: "spring", stiffness: 200, delay: i * 0.1 }}
                >
                  {svc.icon}
                </motion.div>
                <h3 className="font-serif text-xl text-[#c9a050] mb-4 font-normal">{svc.title}</h3>
              </motion.div>
              
              <p className="font-sans text-[13px] text-gray-800 leading-relaxed mb-6 flex-grow">
                {svc.desc}
              </p>
              
              <motion.button 
                whileHover={{ x: 5 }}
                className="font-sans text-xs font-bold text-[#c9a050] group-hover:text-black transition-colors flex items-center justify-center gap-1"
              >
                Learn More <span>&rarr;</span>
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
