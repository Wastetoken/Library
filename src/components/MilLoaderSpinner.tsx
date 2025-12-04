import React from 'react';
import { militaryTheme } from '../constants/styles';

const MilLoaderSpinner: React.FC = () => {
  return (
    <div style={{...militaryTheme.frame, borderRadius: '50%', padding: '4px'}}>
      <div style={{...militaryTheme.bezel, borderRadius: '50%', padding: '4px'}}>
        <div className="w-16 h-16 border-4 border-t-blue-400 border-gray-600 rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default MilLoaderSpinner;
