import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-section bg-black text-white py-24 px-12">
      <div className="container footer-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* Brand & Social */}
        <div className="footer-brand">
          <h2 className="text-3xl font-black mb-6">Dami Restaurant</h2>
          <p className="text-white/50 mb-8 leading-relaxed">
            Redefining the art of gourmet dining and home delivery since 2010. Experience the taste of passion in every bite.
          </p>
          <div className="social-links flex gap-6">
            <a href="#" className="p-3 bg-white/5 rounded-full text-primary-active hover:bg-primary-active hover:text-white transition-all"><Facebook size={20} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full text-primary-active hover:bg-primary-active hover:text-white transition-all"><Instagram size={20} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full text-primary-active hover:bg-primary-active hover:text-white transition-all"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3 className="text-xl font-bold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-white/50">
            <li className="hover:text-primary-active cursor-pointer transition-colors">About Us</li>
            <li className="hover:text-primary-active cursor-pointer transition-colors">Our Menu</li>
            <li className="hover:text-primary-active cursor-pointer transition-colors">Special Offers</li>
            <li className="hover:text-primary-active cursor-pointer transition-colors">Careers</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3 className="text-xl font-bold mb-6">Contact Us</h3>
          <ul className="space-y-6 text-white/50">
            <li className="flex items-start gap-4">
              <MapPin className="text-primary-active shrink-0" size={20} />
              <span>Pokhara, Nepal</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="text-primary-active" size={20} />
              <span>+977 980-0000000</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="text-primary-active" size={20} />
              <span>dami@restaurant.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3 className="text-xl font-bold mb-6">Newsletter</h3>
          <p className="text-white/50 mb-6">Subscribe to get the latest maps and special offers.</p>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Your email address" 
              className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 focus:outline-none focus:border-primary-active transition-all"
            />
            <button className="absolute right-2 top-2 bottom-2 px-6 bg-primary-active text-white font-bold rounded-xl hover:scale-105 active:scale-95 transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="container mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/30 font-semibold tracking-widest uppercase">
        <span>© 2026 Dami Restaurant. All rights reserved.</span>
        <div className="flex gap-8">
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
