import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { 
  Calendar as CalendarIcon, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Trash2, 
  Search, 
  Filter, 
  MoreHorizontal,
  Mail,
  Phone,
  Clock,
  ExternalLink,
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, isToday, parseISO } from 'date-fns';
import toast from 'react-hot-toast';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [appointments, setAppointments] = useState([]);
  const [blockedDates, setBlockedDates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    pendingSms: 0
  });

  useEffect(() => {
    fetchInitialData();
    
    // Subscribe to real-time changes
    const appointmentsSubscription = supabase
      .channel('admin-appointments')
      .on('postgres_changes', { event: '*', table: 'appointments' }, () => {
        fetchInitialData();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(appointmentsSubscription);
    };
  }, []);

  const fetchInitialData = async () => {
    try {
      const [apptsResponse, blockedResponse] = await Promise.all([
        supabase.from('appointments').select('*').order('appointment_date', { ascending: false }),
        supabase.from('blocked_dates').select('*').order('blocked_date', { ascending: true })
      ]);

      if (apptsResponse.error) throw apptsResponse.error;
      if (blockedResponse.error) throw blockedResponse.error;

      setAppointments(apptsResponse.data);
      setBlockedDates(blockedResponse.data);
      
      // Calculate Stats
      const todayCount = apptsResponse.data.filter(a => isToday(parseISO(a.appointment_date))).length;
      const pendingSmsCount = apptsResponse.data.filter(a => !a.sms_sent).length;
      
      setStats({
        total: apptsResponse.data.length,
        today: todayCount,
        pendingSms: pendingSmsCount
      });
    } catch (error) {
      toast.error('Failed to load data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status: newStatus })
      .eq('id', id);

    if (error) {
      toast.error('Failed to update status');
    } else {
      toast.success(`Appointment marked as ${newStatus}`);
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;

    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Delete failed');
    } else {
      toast.success('Appointment deleted');
    }
  };

  const toggleBlockedDate = async (date) => {
    const existing = blockedDates.find(d => d.blocked_date === date);
    
    if (existing) {
      const { error } = await supabase.from('blocked_dates').delete().eq('id', existing.id);
      if (error) toast.error('Failed to unblock date');
      else toast.success('Date unblocked');
    } else {
      const { error } = await supabase.from('blocked_dates').insert([{ blocked_date: date, reason: 'Admin Closed' }]);
      if (error) toast.error('Failed to block date');
      else toast.success('Date blocked');
    }
  };

  const filteredAppointments = appointments.filter(a => {
    const matchesSearch = a.patient_name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         a.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return (
    <div className="min-h-screen pt-40 flex items-center justify-center">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-primary-100 border-t-primary-400 rounded-full"
      />
    </div>
  );

  return (
    <div className="min-h-screen pt-32 pb-24 bg-gray-50/50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 text-primary-400 mb-2">
              <ShieldCheck size={24} />
              <span className="font-bold uppercase tracking-widest text-sm">Security Level: High</span>
            </div>
            <h1 className="text-5xl font-serif font-bold text-secondary-500">Practice Management</h1>
          </div>
          <div className="flex gap-4">
            <button className="btn-outline flex items-center gap-2">
              <ExternalLink size={18} /> Export Data
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            { label: 'Total Bookings', value: stats.total, icon: <Users size={28}/>, color: 'bg-blue-50 text-blue-500' },
            { label: "Today's Schedule", value: stats.today, icon: <CalendarIcon size={28}/>, color: 'bg-amber-50 text-amber-500' },
            { label: 'Pending SMS', value: stats.pendingSms, icon: <AlertCircle size={28}/>, color: 'bg-red-50 text-red-500' }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-4xl font-bold text-secondary-500">{stat.value}</p>
              </div>
              <div className={`p-4 rounded-2xl ${stat.color}`}>
                {stat.icon}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-8 mb-8 border-b border-gray-100">
          {['bookings', 'schedule'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                activeTab === tab ? 'text-primary-400' : 'text-gray-400 hover:text-secondary-500'
              }`}
            >
              {tab} Management
              {activeTab === tab && (
                <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-primary-400 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Booking Content */}
        {activeTab === 'bookings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-8">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search by name or phone..." 
                  className="input-field pl-12"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <div className="flex items-center gap-2 bg-white px-4 py-3 rounded-xl border border-gray-100">
                  <Filter size={18} className="text-gray-400" />
                  <select 
                    className="bg-transparent font-medium text-secondary-500 outline-none"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="all">All Status</option>
                    <option value="booked">Booked</option>
                    <option value="checked-in">Checked-in</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50 border-b border-gray-100">
                    <tr>
                      <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Patient</th>
                      <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Date & Time</th>
                      <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest">SMS</th>
                      <th className="px-8 py-6 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <AnimatePresence>
                      {filteredAppointments.map((appt) => (
                        <motion.tr 
                          key={appt.id}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-gray-50/30 transition-colors"
                        >
                          <td className="px-8 py-6">
                            <div className="font-bold text-secondary-500 mb-1">{appt.patient_name}</div>
                            <div className="flex items-center gap-4 text-xs text-gray-400">
                              <span className="flex items-center gap-1"><Phone size={12}/> {appt.phone}</span>
                              <span className="flex items-center gap-1"><Mail size={12}/> {appt.email}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <div className="font-medium text-secondary-500">{format(parseISO(appt.appointment_date), 'MMMM d, yyyy')}</div>
                            <div className="text-sm text-gray-400 flex items-center gap-1"><Clock size={14}/> {appt.time_slot}</div>
                          </td>
                          <td className="px-8 py-6">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                              appt.status === 'completed' ? 'bg-green-50 text-green-600' :
                              appt.status === 'cancelled' ? 'bg-red-50 text-red-600' :
                              appt.status === 'checked-in' ? 'bg-blue-50 text-blue-600' :
                              'bg-primary-50 text-primary-500'
                            }`}>
                              {appt.status}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            {appt.sms_sent ? (
                              <div className="text-green-500 flex items-center gap-1 text-xs font-bold"><CheckCircle2 size={16}/> Sent</div>
                            ) : (
                              <div className="text-gray-300 flex items-center gap-1 text-xs font-bold"><Clock size={16}/> Pending</div>
                            )}
                          </td>
                          <td className="px-8 py-6 text-right">
                            <div className="flex justify-end gap-3">
                              <select 
                                onChange={(e) => updateStatus(appt.id, e.target.value)}
                                className="bg-gray-50 border border-gray-100 rounded-lg px-2 py-1 text-xs font-bold"
                                value={appt.status}
                              >
                                <option value="booked">Mark Booked</option>
                                <option value="checked-in">Checked-in</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                              <button 
                                onClick={() => deleteAppointment(appt.id)}
                                className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* Schedule Content */}
        {activeTab === 'schedule' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl">
            <h3 className="text-2xl font-serif font-bold text-secondary-500 mb-8">Manage Blocked Dates</h3>
            <div className="glass-card p-10 space-y-8">
              <div className="flex gap-4 items-end">
                <div className="flex-grow space-y-3">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-widest pl-1">Target Date to Block</label>
                  <input type="date" id="block-date-input" className="input-field" />
                </div>
                <button 
                  onClick={() => {
                    const date = document.getElementById('block-date-input').value;
                    if (date) toggleBlockedDate(date);
                  }}
                  className="btn-primary"
                >
                  Confirm Block
                </button>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-6">Currently Blocked</h4>
                {blockedDates.length === 0 ? (
                  <div className="p-8 text-center bg-gray-50 rounded-2xl text-gray-400 italic">No dates are currently blocked.</div>
                ) : (
                  <div className="grid gap-4">
                    {blockedDates.map((d) => (
                      <div key={d.id} className="flex justify-between items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-4">
                          <XCircle className="text-red-400" size={24} />
                          <div>
                            <div className="font-bold text-secondary-500">{format(parseISO(d.blocked_date), 'MMMM d, yyyy')}</div>
                            <div className="text-sm text-gray-400">{d.reason || 'Closed'}</div>
                          </div>
                        </div>
                        <button 
                          onClick={() => toggleBlockedDate(d.blocked_date)}
                          className="text-primary-400 font-bold text-sm hover:underline"
                        >
                          Unblock Date
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Admin;
