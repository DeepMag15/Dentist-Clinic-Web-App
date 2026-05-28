import React from 'react';
import { Mail, Phone, MapPin, Globe, Clock, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-secondary-900 text-white pt-32 pb-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-400/30 to-transparent"></div>
      <div className="absolute top-1/4 -right-20 w-64 h-64 bg-primary-400/5 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-primary-400 p-2 rounded-xl">
                <Globe className="text-white" size={24} />
              </div>
              <span className="text-3xl font-bold font-serif tracking-tight">BrightSmile</span>
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed">
              Redefining the dental experience through biological excellence and patient comfort in the heart of San Francisco.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a 
                  key={i}
                  whileHover={{ y: -5, backgroundColor: 'var(--primary-400)' }}
                  href="#" 
                  className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center transition-all duration-300 text-gray-400 hover:text-white"
                >
                  <Icon size={22} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-10 font-serif tracking-wide uppercase text-sm text-primary-400">Navigation</h4>
            <ul className="space-y-5">
              {[
                { name: 'Home', path: '/' },
                { name: 'About', path: '/about' },
                { name: 'Services', path: '/services' },
                { name: 'Contact', path: '/contact' },
                { name: 'Book Now', path: '/appointment' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-primary-400 text-lg transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 bg-primary-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-10 font-serif tracking-wide uppercase text-sm text-primary-400">Contact</h4>
            <ul className="space-y-8">
              <li className="flex items-start gap-4 group">
                <div className="mt-1 p-2 bg-white/5 rounded-lg group-hover:bg-primary-400/20 transition-colors">
                  <MapPin className="text-primary-400" size={20} />
                </div>
                <span className="text-gray-400 text-lg">123 Dental Way, Suite 400<br />San Francisco, CA 94103</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary-400/20 transition-colors">
                  <Phone className="text-primary-400" size={20} />
                </div>
                <span className="text-gray-400 text-lg">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 bg-white/5 rounded-lg group-hover:bg-primary-400/20 transition-colors">
                  <Mail className="text-primary-400" size={20} />
                </div>
                <span className="text-gray-400 text-lg">care@brightsmile.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-10 font-serif tracking-wide uppercase text-sm text-primary-400">Hours</h4>
            <ul className="space-y-6">
              <li className="flex items-center gap-4 group">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Clock className="text-primary-400" size={20} />
                </div>
                <div>
                  <p className="font-bold">Mon - Fri</p>
                  <p className="text-gray-400 text-sm italic">09:00 AM - 06:00 PM</p>
                </div>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-2 bg-white/5 rounded-lg">
                  <Clock className="text-primary-400" size={20} />
                </div>
                <div>
                  <p className="font-bold">Saturday</p>
                  <p className="text-gray-400 text-sm italic">10:00 AM - 03:00 PM</p>
                </div>
              </li>
              <li className="text-primary-300 font-bold tracking-widest uppercase text-xs pt-2">
                Sunday: Closed
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} BrightSmile Dental. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-gray-500">
            <Link to="/privacy" className="hover:text-primary-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

