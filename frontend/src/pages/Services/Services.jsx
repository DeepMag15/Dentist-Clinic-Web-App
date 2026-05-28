import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      title: "Preventative Care",
      desc: "Maintenance and early detection to keep your smile healthy.",
      items: ["Comprehensive Exams", "Professional Cleanings", "Digital X-Rays", "Fluoride Treatments", "Sealants"]
    },
    {
      title: "Restorative Care",
      desc: "Bringing back the function and strength of your natural teeth.",
      items: ["Composite Fillings", "Porcelain Crowns", "Dental Bridges", "Root Canal Therapy", "Full & Partial Dentures"]
    },
    {
      title: "Cosmetic Dentistry",
      desc: "Enhance the beauty of your smile with modern aesthetic solutions.",
      items: ["Laser Teeth Whitening", "Porcelain Veneers", "Composite Bonding", "Smile Makeovers", "Invisalign"]
    },
    {
      title: "Advanced Surgery",
      desc: "Expert surgical procedures with a focus on biological health.",
      items: ["Dental Implants", "Tooth Extractions", "Bone Grafting", "Sinus Lifts", "Gum Grafting"]
    }
  ];

  return (
    <div className="pt-40 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <div className="inline-block px-4 py-1 bg-primary-50 text-primary-400 font-bold text-sm rounded-full mb-6">
            Our Offerings
          </div>
          <h1 className="section-title">Comprehensive Dental Solutions</h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto font-medium leading-relaxed">
            We combine high-tech equipment with a gentle, patient-centered approach to deliver world-class dental care across all specialties.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {serviceCategories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-12 hover:shadow-primary-400/10 transition-shadow"
            >
              <h2 className="text-3xl font-bold font-serif text-secondary-500 mb-4">{cat.title}</h2>
              <p className="text-gray-500 mb-10 text-lg leading-relaxed">{cat.desc}</p>
              <ul className="space-y-6">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-400 group-hover:bg-primary-400 group-hover:text-white transition-colors">
                      <CheckCircle2 size={18} />
                    </div>
                    <span className="text-lg font-medium text-secondary-500/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-16 bg-secondary-900 rounded-[3.5rem] relative overflow-hidden text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-400/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-400/5 rounded-full blur-[80px]"></div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Ready to transform your smile?</h2>
          <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
            Join thousands of happy patients who trust BrightSmile with their oral health. Book your consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/appointment" className="btn-primary px-12 py-6 text-lg inline-flex items-center gap-3">
              Book Appointment <ArrowRight size={22} />
            </Link>
            <Link to="/contact" className="btn-outline border-white/20 text-white hover:bg-white/10 px-12 py-6 text-lg">
              Contact Us
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Services;
