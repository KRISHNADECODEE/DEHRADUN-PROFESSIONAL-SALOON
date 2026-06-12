import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-gray-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: About */}
          <div>
            <a href="#" className="font-serif text-3xl font-bold tracking-widest text-white mb-6 block">
              MT <span className="text-gold">SALON</span>
            </a>
            <p className="font-sans text-sm leading-relaxed mb-6">
              Dehradun's Elite L'Oréal Partner Salon. Step into our world of expert styling, precision care, and uncompromised elegance.
            </p>
            <div className="flex gap-4 font-sans text-xs font-bold tracking-widest uppercase">
              <a href="#" className="hover:text-gold transition-colors">Instagram</a>
              <span className="text-gray-600">|</span>
              <a href="#" className="hover:text-gold transition-colors">Facebook</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li><a href="#hero" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                <span>103, 2, opp. Indian Bank,<br/>Old Nehru Colony, Dharampur,<br/>Dehradun, Uttarakhand 248001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:+917830656436" className="hover:text-gold transition-colors">+91 78306 56436</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href="mailto:info@mtsalon.com" className="hover:text-gold transition-colors">info@mtsalon.com</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Hours */}
          <div>
            <h4 className="font-serif text-xl font-bold text-white mb-6">Working Hours</h4>
            <ul className="space-y-4 font-sans text-sm">
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0" />
                <div>
                  <span className="block font-bold text-white mb-1">Monday - Sunday</span>
                  <span>9:00 AM - 9:00 PM</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center font-sans text-xs tracking-wider">
          <p>&copy; {new Date().getFullYear()} MT Unisex Salon. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}
