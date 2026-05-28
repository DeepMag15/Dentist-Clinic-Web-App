import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Scissors as Tooth, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Services', href: '/#services-preview' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-lg py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div 
            whileHover={{ rotate: 15 }}
            className="bg-primary-400 p-2.5 rounded-2xl group-hover:bg-secondary-500 transition-colors shadow-lg shadow-primary-400/20"
          >
            <Tooth className="text-white" size={26} />
          </motion.div>
          <span className="text-2xl font-bold font-serif tracking-tight text-secondary-500">BrightSmile</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isHash = link.href.startsWith('/#');
            const isNavLinkActive = location.pathname === link.href && !isHash;
            
            return (
              <Link 
                key={link.name} 
                to={link.href} 
                className={`
                  relative text-sm font-bold uppercase tracking-widest transition-all duration-300
                  ${isNavLinkActive ? 'text-primary-400' : 'text-secondary-500 hover:text-primary-400'}
                `}
              >
                {link.name}
                {isNavLinkActive && (
                  <motion.div 
                    layoutId="nav-underline"
                    className="absolute -bottom-2 left-0 w-full h-0.5 bg-primary-400 rounded-full" 
                  />
                )}
              </Link>
            );
          })}
          <Link to="/appointment" className="btn-primary">
            Book Appointment
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-secondary-500 p-2 hover:bg-gray-100 rounded-xl transition-colors" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl py-8 border-t border-gray-100"
          >
            <div className="flex flex-col gap-2 px-6">
              {navLinks.map((link) => {
                const isHash = link.href.startsWith('/#');
                const isNavLinkActive = location.pathname === link.href && !isHash;

                return (
                  <Link 
                    key={link.name} 
                    to={link.href} 
                    onClick={() => setMobileMenuOpen(false)}
                    className={`
                      block py-4 text-lg font-bold transition-all
                      ${isNavLinkActive ? 'text-primary-400' : 'text-secondary-500'}
                    `}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-6">
                <Link 
                  to="/appointment" 
                  className="w-full block text-center btn-primary" 
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

