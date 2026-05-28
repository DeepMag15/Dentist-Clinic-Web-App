import { format, parse, addMinutes, isBefore, startOfDay, isEqual } from 'date-fns';

/**
 * Generates available time slots for a given date based on clinic configuration
 * and existing appointments.
 */
export const generateAvailableSlots = (selectedDate, config, bookedSlots) => {
  const dayOfWeek = selectedDate.getDay();
  const dayConfig = config.find(c => c.day_of_week === dayOfWeek);

  if (!dayConfig) return [];

  const slots = [];
  let currentTime = parse(dayConfig.start_time, 'HH:mm:ss', selectedDate);
  const endTime = parse(dayConfig.end_time, 'HH:mm:ss', selectedDate);
  const duration = dayConfig.slot_duration;

  const now = new Date();
  const isToday = isEqual(startOfDay(selectedDate), startOfDay(now));

  // Optimization: Pre-index booked slots as a Set for O(1) lookup
  const bookedSet = new Set(bookedSlots.map(b => b.time_slot.substring(0, 5)));

  while (isBefore(currentTime, endTime)) {
    const timeString = format(currentTime, 'HH:mm');
    
    // Check if slot is in the past (if today)
    const isPast = isToday && isBefore(currentTime, now);
    
    // Check if slot is already booked (O(1) with Set)
    const isBooked = bookedSet.has(timeString);

    if (!isPast) {
      slots.push({
        time: timeString,
        available: !isBooked
      });
    }

    currentTime = addMinutes(currentTime, duration);
  }

  return slots;
};

