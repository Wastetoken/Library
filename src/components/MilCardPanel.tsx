import React from 'react';
import { militaryTheme } from '../constants/styles';

interface MilCardPanelProps {
  children: React.ReactNode;
  className?: string;
}

const MilCardPanel: React.FC<MilCardPanelProps> = ({ children, className = '' }) => {
  return (
    <div style={militaryTheme.frame} className={`mil-card-panel ${className}`}>
      <div style={militaryTheme.bezel}>
        {children}
      </div>
    </div>
  );
};

export default MilCardPanel;
