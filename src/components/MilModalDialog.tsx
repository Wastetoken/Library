import React from 'react';
import { militaryTheme } from '../constants/styles';

interface MilModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title: string;
}

const MilModalDialog: React.FC<MilModalDialogProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div style={militaryTheme.frame} className="w-full max-w-md">
        <div style={militaryTheme.bezel}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl text-white">{title}</h2>
            <button onClick={onClose} className="text-gray-300 hover:text-white">&times;</button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default MilModalDialog;
