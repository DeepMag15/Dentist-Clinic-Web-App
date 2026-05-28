import React from 'react';
import { Clock } from 'lucide-react';

const SlotPicker = ({ slots, selectedSlot, onSelect, loading }) => {
  if (loading) {
    return (
      <div className="flex flex-wrap gap-3 animate-pulse">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="h-12 w-24 bg-gray-200 rounded-xl"></div>
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="p-8 text-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
        <p className="text-gray-500 font-medium italic">No available slots for this date. Please select another day.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
      {slots.map((slot) => (
        <button
          key={slot.time}
          type="button"
          disabled={!slot.available}
          onClick={() => onSelect(slot.time)}
          className={`
            py-3 rounded-xl font-medium transition-all duration-200
            ${!slot.available 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-transparent' 
              : selectedSlot === slot.time
                ? 'bg-primary-400 text-white shadow-lg ring-2 ring-primary-400 ring-offset-2 border-transparent'
                : 'bg-white border-2 border-gray-100 text-secondary-500 hover:border-primary-400 hover:shadow-md'
            }
          `}
        >
          {slot.time}
        </button>
      ))}
    </div>
  );
};

export default SlotPicker;
