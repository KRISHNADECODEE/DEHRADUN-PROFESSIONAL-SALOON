import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Phone, Scissors, Calendar, Clock, CheckCircle } from 'lucide-react';

const FlowerArt = () => (
  <svg 
    viewBox="0 0 200 300" 
    className="absolute -right-20 -bottom-20 w-80 h-auto stroke-[#c9a050] opacity-10 z-0 pointer-events-none transform rotate-45"
    fill="none" 
    strokeWidth="0.5"
  >
    <path d="M100 80 C 70 50, 40 90, 80 120 C 60 140, 80 170, 110 140 C 140 170, 170 140, 140 110 C 170 80, 130 50, 100 80 Z" />
    <path d="M100 90 C 80 70, 60 100, 90 120 C 80 135, 95 155, 110 135 C 130 155, 150 130, 130 110 C 150 90, 120 70, 100 90 Z" />
  </svg>
);

export default function BookingModal({ isOpen, onClose, selectedService }) {
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: selectedService || '',
    date: '',
    time: ''
  });

  useEffect(() => {
    if (selectedService) {
      setFormData(prev => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setIsSuccess(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Bright Glassmorphic Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-white/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] overflow-hidden border border-[#f4ece3]"
          >
            {/* Background Art */}
            <FlowerArt />

            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {isSuccess ? (
              <div className="p-12 text-center relative z-10 flex flex-col items-center justify-center min-h-[400px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                >
                  <CheckCircle className="w-20 h-20 text-[#c9a050] mb-6" />
                </motion.div>
                <h3 className="font-serif text-3xl text-black mb-3">Request Received!</h3>
                <p className="font-sans text-gray-500">We will call you shortly to confirm your luxury appointment.</p>
              </div>
            ) : (
              <div className="p-8 md:p-10 relative z-10">
                <div className="mb-8">
                  <h2 className="font-serif text-4xl text-black font-normal mb-2">
                    Book <span className="text-[#c9a050] italic">Appointment</span>
                  </h2>
                  <p className="font-sans text-sm text-gray-500">
                    We'll call to confirm your slot within 15 minutes.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name Input */}
                  <div>
                    <label className="flex items-center gap-2 font-sans text-xs font-bold tracking-widest text-[#c9a050] uppercase mb-2">
                      <User className="w-4 h-4" /> Full Name
                    </label>
                    <input 
                      required type="text" placeholder="e.g. Rahul Sharma"
                      className="w-full bg-gray-50 border border-gray-200 text-black px-4 py-3 rounded-lg focus:outline-none focus:border-[#c9a050] focus:ring-1 focus:ring-[#c9a050] transition-colors placeholder:text-gray-400"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="flex items-center gap-2 font-sans text-xs font-bold tracking-widest text-[#c9a050] uppercase mb-2">
                      <Phone className="w-4 h-4" /> Phone Number
                    </label>
                    <input 
                      required type="tel" pattern="[0-9]{10}" placeholder="9876543210"
                      className="w-full bg-gray-50 border border-gray-200 text-black px-4 py-3 rounded-lg focus:outline-none focus:border-[#c9a050] focus:ring-1 focus:ring-[#c9a050] transition-colors placeholder:text-gray-400"
                    />
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label className="flex items-center gap-2 font-sans text-xs font-bold tracking-widest text-[#c9a050] uppercase mb-2">
                      <Scissors className="w-4 h-4" /> Service
                    </label>
                    <select 
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-200 text-black px-4 py-3 rounded-lg focus:outline-none focus:border-[#c9a050] focus:ring-1 focus:ring-[#c9a050] transition-colors appearance-none"
                    >
                      <option value="" disabled>— Select a Service —</option>
                      <option value="Hair Styling">Hair Styling & Care</option>
                      <option value="Skin Treatments">Skin Treatments</option>
                      <option value="Bridal Makeup">Bridal Makeup</option>
                      <option value="Prince Grooming">Prince Grooming</option>
                      <option value="Princess Styling">Princess Styling</option>
                      <option value="Nail Extensions">Nail Extensions</option>
                      <option value="Other">Other (Consultation)</option>
                    </select>
                  </div>

                  {/* Date and Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="flex items-center gap-2 font-sans text-xs font-bold tracking-widest text-[#c9a050] uppercase mb-2">
                        <Calendar className="w-4 h-4" /> Date
                      </label>
                      <input 
                        required type="date"
                        className="w-full bg-gray-50 border border-gray-200 text-black px-4 py-3 rounded-lg focus:outline-none focus:border-[#c9a050] focus:ring-1 focus:ring-[#c9a050] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="flex items-center gap-2 font-sans text-xs font-bold tracking-widest text-[#c9a050] uppercase mb-2">
                        <Clock className="w-4 h-4" /> Time
                      </label>
                      <select 
                        required
                        className="w-full bg-gray-50 border border-gray-200 text-black px-4 py-3 rounded-lg focus:outline-none focus:border-[#c9a050] focus:ring-1 focus:ring-[#c9a050] transition-colors appearance-none"
                      >
                        <option value="" disabled>— Slot —</option>
                        <option value="09:00 AM">09:00 AM - 11:00 AM</option>
                        <option value="11:00 AM">11:00 AM - 01:00 PM</option>
                        <option value="01:00 PM">01:00 PM - 03:00 PM</option>
                        <option value="03:00 PM">03:00 PM - 05:00 PM</option>
                        <option value="05:00 PM">05:00 PM - 07:00 PM</option>
                        <option value="07:00 PM">07:00 PM - 09:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full mt-4 bg-gradient-to-r from-[#e6c17a] to-[#b68c3e] text-black font-sans text-sm font-bold tracking-widest uppercase py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Send Booking Request
                  </motion.button>

                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
