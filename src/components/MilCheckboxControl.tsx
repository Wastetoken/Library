import React from 'react';
import { militaryTheme } from '../constants/styles';

interface MilCheckboxControlProps {
  label: string;
}

const MilCheckboxControl: React.FC<MilCheckboxControlProps> = ({ label }) => {
  return (
    <label className="flex items-center space-x-2 cursor-pointer text-white">
      <div style={{...militaryTheme.frame, padding: '2px', borderRadius: '4px'}}>
        <div style={{...militaryTheme.bezel, width: '20px', height: '20px', padding: '0', borderRadius: '2px'}}>
          <input type="checkbox" className="opacity-0 w-full h-full" />
        </div>
      </div>
      <span>{label}</span>
    </label>
  );
};

export default MilCheckboxControl;
