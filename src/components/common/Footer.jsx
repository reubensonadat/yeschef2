import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Mail, MapPin, Phone, Clock, Music } from 'lucide-react';
import { 
  BRAND_NAME, 
  PHONE_NUMBERS, 
  EMAIL, 
  LOCATIONS, 
  SOCIAL_MEDIA, 
  OPENING_HOURS 
} from '../../utils/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <img src="/logo.png" alt={BRAND_NAME} className="h-10 w-10" />
              <span className="text-xl font-bold font-heading">{BRAND_NAME}</span>
            </div>
            <p className="text-gray-400 mb-4">
              Bringing authentic Ghanaian flavors to your doorstep since 2017.
            </p>
            <div className="flex space-x-4">
              <a 
                href={SOCIAL_MEDIA.facebook} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a 
                href={SOCIAL_MEDIA.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href={SOCIAL_MEDIA.tiktok} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Music size={20} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4 font-heading">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-gray-400 hover:text-white transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4 font-heading">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Phone size={18} className="text-primary mt-0.5" />
                <div>
                  <p className="text-gray-400">Phone: {PHONE_NUMBERS.main}</p>
                  <p className="text-gray-400">WhatsApp: {PHONE_NUMBERS.whatsapp}</p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Mail size={18} className="text-primary mt-0.5" />
                <p className="text-gray-400">{EMAIL}</p>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={18} className="text-primary mt-0.5" />
                <p className="text-gray-400">{LOCATIONS.osu}</p>
              </li>
            </ul>
          </motion.div>

          {/* Opening Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4 font-heading">Opening Hours</h3>
            <div className="flex items-start space-x-2">
              <Clock size={18} className="text-primary mt-0.5" />
              <p className="text-gray-400">{OPENING_HOURS}</p>
            </div>
          </motion.div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} {BRAND_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;