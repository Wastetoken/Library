import React from 'react';
import { militaryTheme } from '../constants/styles';

interface MilAvatarComponentProps {
  src: string;
  alt: string;
}

const MilAvatarComponent: React.FC<MilAvatarComponentProps> = ({ src, alt }) => {
  return (
    <div style={{...militaryTheme.frame, borderRadius: '50%', padding: '3px'}} className="inline-block">
      <img src={src} alt={alt} className="block w-16 h-16 rounded-full" />
    </div>
  );
};

export default MilAvatarComponent;
