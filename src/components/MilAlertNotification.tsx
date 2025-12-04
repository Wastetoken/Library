import React from 'react';
import { militaryTheme } from '../constants/styles';

interface MilAlertNotificationProps {
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

const MilAlertNotification: React.FC<MilAlertNotificationProps> = ({ message, type }) => {
  const typeClasses = {
    info: 'text-blue-200',
    success: 'text-green-200',
    warning: 'text-yellow-200',
    error: 'text-red-200',
  };

  return (
    <div style={militaryTheme.frame}>
      <div style={{...militaryTheme.bezel, padding: '1rem'}} className={`${typeClasses[type]}`}>
        <p>{message}</p>
      </div>
    </div>
  );
};

export default MilAlertNotification;
