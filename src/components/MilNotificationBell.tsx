import React from 'react';
import { militaryTheme } from '../constants/styles';

const MilNotificationBell: React.FC = () => {
  return (
    <div style={{...militaryTheme.frame, borderRadius: '50%', padding: '3px'}} className="relative">
      <div style={{...militaryTheme.bezel, borderRadius: '50%', padding: '8px'}}>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
        <span className="absolute top-0 right-0 block h-3 w-3 rounded-full bg-red-500 ring-2 ring-gray-800"></span>
      </div>
    </div>
  );
};

export default MilNotificationBell;
