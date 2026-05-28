import React, { useState, useEffect, useMemo } from 'react';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { format, isBefore, startOfToday, parseISO } from 'date-fns';
import { toast } from 'react-hot-toast';
import { Calendar as CalendarIcon, User, Phone, Mail, CheckCircle, Loader2, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import { generateAvailableSlots } from '../../utils/slotGenerator';
import SlotPicker from '../../components/SlotPicker';

const Appointment = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [availableSlots, setAvailableSlots] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  const today = useMemo(() => startOfToday(), []);

  // Fetch blocked dates on mount
  useEffect(() => {
    const fetchBlockedDates = async () => {
      try {
        const { data, error } = await supabase
          .from('blocked_dates')
          .select('blocked_date');
        
        if (error) throw error;
        setBlockedDates(data.map(d => parseISO(d.blocked_date)));
      } catch (error) {
        console.error('Error fetching blocked dates:', error);
      }
    };
    fetchBlockedDates();
  }, []);

  // Fetch slots whenever date changes
  useEffect(() => {
    const fetchSlots = async () => {
      if (!selectedDate) return;
      
      setLoadingSlots(true);
      setSelectedSlot(null);
      
      try {
        const dateStr = format(selectedDate, 'yyyy-MM-dd');
        
        // 1. Get Clinic Config
        const { data: config, error: configError } = await supabase
          .from('available_slots')
          .select('*')
          .eq('is_active', true);
          
        if (configError) throw configError;

        // 2. Get Booked Slots
        const { data: booked, error: bookedError } = await supabase
          .from('appointments')
          .select('time_slot')
          .eq('appointment_date', dateStr)
          .eq('status', 'booked');
          
        if (bookedError) throw bookedError;

        // 3. Generate Slots
        const generated = generateAvailableSlots(selectedDate, config, booked || []);
        setAvailableSlots(generated);
      } catch (error) {
        console.error('Error fetching slots:', error);
        toast.error('Failed to load available times');
      } finally {
        setLoadingSlots(false);
      }
    };

    fetchSlots();
  }, [selectedDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      toast.error('Please select a time slot');
      return;
    }

    setSubmitting(true);
    const dateStr = format(selectedDate, 'yyyy-MM-dd');

    try {
      const { error } = await supabase
        .from('appointments')
        .insert([
          {
            patient_name: formData.name,
            phone: formData.phone,
            email: formData.email,
            appointment_date: dateStr,
            time_slot: selectedSlot
          }
        ]);

      if (error) {
        if (error.code === '23505') {
          toast.error('This slot was just booked. Please pick another one.');
          // Refresh slots
          setSelectedDate(new Date(selectedDate));
        } else {
          throw error;
        }
      } else {
        setSuccess(true);
        toast.success('Appointment booked successfully!');
      }
    } catch (error) {
      console.error('Booking error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-[80vh] flex items-center justify-center px-6 py-20"
      >
        <div className="glass-card max-w-xl w-full p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-primary-400"></div>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-24 h-24 bg-primary-100 text-primary-400 rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-inner"
          >
            <CheckCircle size={56} strokeWidth={1.5} />
          </motion.div>
          <h2 className="text-4xl font-bold text-secondary-500 mb-6 font-serif">You're All Set!</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Your visit is confirmed for <br />
            <span className="text-secondary-500 font-bold">{format(selectedDate, 'EEEE, MMMM do')}</span> at <span className="text-primary-400 font-bold underline decoration-2 underline-offset-4">{selectedSlot}</span>.
          </p>
          <div className="bg-primary-50 p-6 rounded-2xl mb-12 border border-primary-100/50">
            <p className="text-sm text-primary-600 font-medium">
              We've sent a confirmation SMS to <span className="font-bold">{formData.phone}</span>.
            </p>
          </div>
          <Link 
            to="/"
            className="btn-primary w-full flex items-center justify-center gap-3"
          >
            <ArrowLeft size={20} /> Return to Home
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.section 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-40 pb-24 bg-gray-50/50 min-h-screen"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-center mb-20"
          >
            <div className="inline-block px-4 py-1 bg-primary-50 text-primary-400 font-bold text-sm rounded-full mb-6">
              Online Booking
            </div>
            <h2 className="section-title">Schedule Your Visit</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
              Take the first step towards your perfect smile. Direct booking, no hassle.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Step 1: Calendar */}
            <motion.div 
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-5 glass-card p-10"
            >
              <div className="flex items-center gap-4 mb-10 text-secondary-500">
                <div className="w-10 h-10 bg-primary-400 text-white rounded-xl flex items-center justify-center font-bold">1</div>
                <div className="font-bold text-lg uppercase tracking-wider">Select Date</div>
              </div>
              <div className="flex justify-center bg-white/50 p-6 rounded-3xl border border-gray-100">
                <DayPicker
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  disabled={[{ before: today }, ...blockedDates]}
                  modifiersStyles={{
                    selected: { backgroundColor: 'var(--primary-400)', color: 'white', borderRadius: '12px' },
                    today: { color: 'var(--primary-400)', fontWeight: 'bold' }
                  }}
                  className="!m-0"
                />
              </div>
              <div className="mt-8 flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                  <span className="text-gray-500 font-medium">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-gray-200 rounded-full"></div>
                  <span className="text-gray-500 font-medium">Unavailable</span>
                </div>
              </div>
            </motion.div>

            {/* Step 2: Details & Slots */}
            <motion.div 
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-7 space-y-8"
            >
              <div className="glass-card p-10">
                <div className="flex items-center gap-4 mb-10 text-secondary-500">
                  <div className="w-10 h-10 bg-primary-400 text-white rounded-xl flex items-center justify-center font-bold">2</div>
                  <div className="font-bold text-lg uppercase tracking-wider">Pick Time & Details</div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Slots Section */}
                  <div>
                    <label className="block text-sm font-bold text-secondary-500 mb-6 uppercase tracking-widest pl-1">
                      Available on {selectedDate ? format(selectedDate, 'MMM do, yyyy') : '...'}
                    </label>
                    <SlotPicker 
                      slots={availableSlots} 
                      selectedSlot={selectedSlot} 
                      onSelect={setSelectedSlot}
                      loading={loadingSlots}
                    />
                  </div>

                  {/* Form Inputs */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-secondary-500 ml-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="text"
                          required
                          placeholder="John Doe"
                          className="input-field pl-14"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-sm font-bold text-secondary-500 ml-1">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="tel"
                          required
                          placeholder="+1 (555) 000-0000"
                          className="input-field pl-14"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="md:col-span-2 space-y-3">
                      <label className="text-sm font-bold text-secondary-500 ml-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                          type="email"
                          required
                          placeholder="john@example.com"
                          className="input-field pl-14"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={submitting || !selectedSlot}
                    className="w-full btn-primary py-6 text-xl flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="animate-spin" size={26} />
                        Securing Your Slot...
                      </>
                    ) : (
                      <>
                        Confirm My Appointment <CheckCircle className="group-hover:scale-125 transition-transform" size={26} />
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-sm text-gray-400 font-medium italic">
                    By confirming, you agree to receive a reminder SMS.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Appointment;

