import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Contact = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Hidden Admin Key
    if (formData.name.toLowerCase() === 'admin access') {
      toast.success('Admin access granted');
      navigate('/admin');
      return;
    }

    // Normal message logic
    toast.success('Message sent! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-40 pb-24 bg-[#FDFCFA]">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <div className="inline-block px-4 py-1 bg-primary-50 text-primary-400 font-bold text-sm rounded-full mb-6">
            Get In Touch
          </div>
          <h1 className="section-title">We'd Love to Hear From You</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Have questions about a treatment or want to schedule via phone? Reach out to our friendly team.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5 space-y-10"
          >
            <div className="glass-card p-10 space-y-12">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary-50 text-primary-400 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-secondary-500 mb-2">Our Location</h3>
                  <p className="text-lg text-gray-500 leading-relaxed">
                    123 Dental Way, Suite 400<br />
                    San Francisco, CA 94103
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary-50 text-primary-400 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-secondary-500 mb-2">Call Us</h3>
                  <p className="text-lg text-gray-500">+1 (555) 123-4567</p>
                  <p className="text-sm text-gray-400 mt-1 italic">Mon-Fri, 9am - 6pm</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-primary-50 text-primary-400 rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                  <Mail size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-secondary-500 mb-2">Email Us</h3>
                  <p className="text-lg text-gray-500">care@brightsmile.com</p>
                  <p className="text-sm text-gray-400 mt-1 italic">Responses within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 bg-secondary-900 text-white border-none shadow-secondary-900/20">
              <div className="flex items-center gap-4 mb-8">
                <Clock className="text-primary-400" size={28} />
                <h3 className="text-xl font-bold">Office Hours</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-gray-400 font-medium">Monday - Friday</span>
                  <span className="font-bold">9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-gray-400 font-medium">Saturday</span>
                  <span className="font-bold">10:00 AM - 3:00 PM</span>
                </li>
                <li className="flex justify-between items-center text-primary-300">
                  <span className="font-medium italic">Sunday</span>
                  <span className="font-bold uppercase tracking-widest text-sm">Closed</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100/50 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <h3 className="text-3xl font-bold font-serif text-secondary-500 mb-10">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-secondary-500 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Name" 
                      className="input-field" 
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-secondary-500 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="email@example.com" 
                      className="input-field" 
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-secondary-500 ml-1">Subject</label>
                  <select 
                    name="subject"
                    className="input-field appearance-none bg-gray-50"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option>General Inquiry</option>
                    <option>Appointment Question</option>
                    <option>Billing & Insurance</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-secondary-500 ml-1">Message</label>
                  <textarea 
                    name="message"
                    placeholder="How can we help you?" 
                    rows="5" 
                    className="input-field resize-none"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="w-full btn-primary py-6 text-xl flex items-center justify-center gap-4 group">
                  Send Message <Send className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" size={24} />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
