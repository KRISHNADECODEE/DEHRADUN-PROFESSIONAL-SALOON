import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: "What are your operating hours?", a: "We are open daily from 9:00 AM to 9:00 PM. We recommend booking in advance, though walk-ins are accommodated subject to availability." },
  { q: "Do you use premium, branded products?", a: "Absolutely. We exclusively use international luxury brands including L'Oréal Professionnel, Kérastase, and O3+ to ensure unparalleled results." },
  { q: "How do you maintain hygiene standards?", a: "Hygiene is our utmost priority. All tools are autoclaved, fresh towels are provided for every client, and our stations are sanitized meticulously after each service." },
  { q: "How can I book an appointment?", a: "You can book an appointment by calling us directly at +91 78306 56436, or by using the 'Book Appointment' button on this website." }
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-32 bg-dark">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold mb-6">Concierge</p>
            <h2 className="font-serif text-4xl md:text-5xl text-pearl leading-tight">
              Frequently Asked <span className="text-gold-gradient italic">Questions</span>
            </h2>
          </motion.div>
        </div>

        <div className="space-y-2 border-t border-gold/20">
          {faqs.map((faq, i) => (
            <div key={i} className="luxury-border-b">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-8 flex items-center justify-between text-left focus:outline-none group"
              >
                <span className={`font-serif text-xl md:text-2xl transition-colors duration-300 ${openIndex === i ? 'text-gold' : 'text-pearl group-hover:text-gold'}`}>
                  {faq.q}
                </span>
                <span className="text-gold ml-6 shrink-0 transition-transform duration-500">
                  {openIndex === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="font-sans text-sm md:text-base text-gray-400 leading-relaxed pb-8 pr-12">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
