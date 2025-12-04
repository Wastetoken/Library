import React from 'react';
import { militaryTheme } from '../constants/styles';

const MilCalendarPicker: React.FC = () => {
  return (
    <div style={militaryTheme.frame} className="p-1">
      <div style={militaryTheme.bezel} className="p-4">
        <div className="text-center text-white font-bold mb-2">October 2023</div>
        <div className="grid grid-cols-7 gap-2 text-center text-gray-400">
          <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
          {Array.from({ length: 31 }, (_, i) => (
            <div key={i} className="p-1 rounded-full hover:bg-gray-600 cursor-pointer text-white">
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MilCalendarPicker;
