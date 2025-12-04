import React from 'react';
import { militaryTheme } from '../constants/styles';

const MilDropdownControl: React.FC = () => {
  return (
    <div style={militaryTheme.frame}>
      <select style={militaryTheme.bezel} className="w-full bg-transparent text-white p-2 focus:outline-none">
        <option className="bg-gray-800">Option 1</option>
        <option className="bg-gray-800">Option 2</option>
        <option className="bg-gray-800">Option 3</option>
      </select>
    </div>
  );
};

export default MilDropdownControl;
