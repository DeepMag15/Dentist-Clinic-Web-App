import React, { useState } from 'react';
import { ArrowRight, Star, Shield, Award, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import About from '../About/About';

// Import local images
import whiteningImg from '../../assets/whitening.png';
import orthodonticsImg from '../../assets/orthodontics.png';
import implantImg from '../../assets/implant.png';

const Home = () => {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    { 
      id: 'gen',
      title: 'General Dentistry', 
      desc: 'Routine checkups, cleanings, and preventative care for all ages.', 
      details: 'Our general dentistry services include comprehensive oral exams, professional cleanings, fluoride treatments, and digital X-rays to detect issues early.',
      img: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      id: 'cosm',
      title: 'Cosmetic Dentistry', 
      desc: 'Smile makeovers, whitening, and porcelain veneers.', 
      details: 'Transform your smile with our advanced cosmetic treatments. We offer laser whitening, custom veneers, and composite bonding to achieve the perfect look.',
      img: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      id: 'impl',
      title: 'Dental Implants', 
      desc: 'Permanent root replacements for missing teeth.', 
      details: 'Our implant specialists use 3D printing and precise surgical guides to replace missing teeth with permanent, natural-looking results.',
      img: implantImg 
    },
    { 
      id: 'whit',
      title: 'Teeth Whitening', 
      desc: 'Professional-grade whitening for a brighter smile.', 
      details: 'Experience professional whitening that is safe, fast, and remarkably effective. Get up to 8 shades whiter in just one visit.',
      img: whiteningImg 
    },
    { 
      id: 'ortho',
      title: 'Orthodontics', 
      desc: 'Clear aligners and modern braces for all ages.', 
      details: 'Straighten your teeth with Invisalign or traditional modern braces. Our orthodontic team provides personalized paths to alignment.',
      img: orthodonticsImg 
    },
    { 
      id: 'ped',
      title: 'Pediatric Care', 
      desc: 'Gentle dental care designed specifically for children.', 
      details: 'We specialize in making the first dental visits fun and stress-free for kids. Our friendly team ensures a lifetime of healthy habits.',
      img: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800' 
    }
  ];

  const toggleExpand = (id) => {
    setExpandedService(expandedService === id ? null : id);
  };

  const fadeInUp = {
    initial: { y: 40, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div id="home">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent z-10"></div>
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070" 
            alt="Dental Clinic" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-primary-100/80 backdrop-blur-md text-primary-600 px-5 py-2.5 rounded-full mb-10 font-bold text-sm"
            >
              <Star size={16} fill="currentColor" />
              <span>Rated #1 Dental Clinic in the Bay Area</span>
            </motion.div>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-7xl md:text-9xl mb-8 leading-[1.05] font-serif text-secondary-500"
            >
              Modern Care for your <span className="text-primary-400 relative">Total Comfort.<motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ delay: 1, duration: 1 }} className="absolute -bottom-2 left-0 h-1 bg-primary-200 rounded-full" /></span>
            </motion.h1>
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-2xl text-gray-600 mb-12 leading-relaxed max-w-xl"
            >
              Experience dental care redefined. Our advanced biological approach and spa-like environment ensure your visit is as pleasant as it is effective.
            </motion.p>
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-6 items-center"
            >
              <Link to="/appointment" className="btn-primary flex items-center gap-3 px-12 py-6 text-lg">
                Book Your Visit <ArrowRight size={22} />
              </Link>
              <a href="#services-preview" className="group text-primary-400 font-bold text-lg flex items-center gap-2">
                Explore Services <ChevronDown className="group-hover:translate-y-1 transition-transform" />
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="mt-24 flex gap-12 border-t border-gray-100 pt-12"
            >
              <div>
                <div className="text-4xl font-bold font-serif text-secondary-500">15+</div>
                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-2">Years Expert Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold font-serif text-secondary-500">10k+</div>
                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest mt-2">Happy Smiles Restored</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Points */}
      <section className="py-24 bg-secondary-900 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { icon: <Shield />, text: "100% Safe & Sterile" },
              { icon: <Award />, text: "Voted Best 2023" },
              { icon: <Users />, text: "Family Specialists" },
              { icon: <Star />, text: "4.9/5 Avg Rating" }
            ].map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-5 text-white group cursor-default"
              >
                <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-primary-400 group-hover:text-white transition-all duration-300 text-primary-400">
                  {React.cloneElement(p.icon, { size: 36 })}
                </div>
                <span className="text-lg font-bold tracking-wide">{p.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Component Section */}
      <motion.div {...fadeInUp}>
        <About />
      </motion.div>

      {/* Quick Services Preview */}
      <section id="services-preview" className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div 
            {...fadeInUp}
            className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8"
          >
            <div className="max-w-2xl">
              <div className="inline-block px-4 py-1 bg-primary-50 text-primary-400 font-bold text-sm rounded-full mb-6">
                Our Expertise
              </div>
              <h2 className="section-title">Premium Dental Care</h2>
              <p className="text-xl text-gray-500 leading-relaxed">
                We provide a comprehensive range of biological treatments using the latest surgical and diagnostic technology available in modern dentistry.
              </p>
            </div>
            <Link to="/services" className="group text-primary-400 font-bold text-lg flex items-center gap-2">
              All Services <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {services.map((s, i) => (
              <motion.div 
                key={s.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`group cursor-pointer bg-gray-50/50 p-8 rounded-[3rem] border border-transparent hover:border-primary-100 hover:bg-white transition-all duration-500 ${expandedService === s.id ? 'lg:col-span-2' : ''}`}
              >
                <div className="rounded-[2rem] overflow-hidden mb-8 shadow-xl relative h-64 border-4 border-white">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-secondary-900/10 group-hover:bg-transparent transition-all"></div>
                </div>
                <h3 className="text-3xl font-bold font-serif mb-4 text-secondary-500">{s.title}</h3>
                <p className="text-lg text-gray-500 mb-8 leading-relaxed line-clamp-2">{s.desc}</p>
                
                <AnimatePresence>
                  {expandedService === s.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mb-8 py-6 border-t border-gray-100 overflow-hidden"
                    >
                      <p className="text-gray-600 leading-relaxed italic text-lg">{s.details}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  onClick={() => toggleExpand(s.id)}
                  className="w-full py-4 rounded-2xl bg-white border border-gray-100 text-primary-400 font-bold flex items-center justify-center gap-3 hover:bg-primary-400 hover:text-white transition-all"
                >
                  {expandedService === s.id ? (
                    <>Show Less <ChevronUp size={20} /></>
                  ) : (
                    <>Read More <ChevronDown size={20} /></>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

