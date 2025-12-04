import React from 'react';
import { militaryTheme } from '../constants/styles';

const MilFileUploader: React.FC = () => {
  return (
    <div style={militaryTheme.frame}>
      <div style={militaryTheme.bezel} className="p-4 text-center">
        <p className="text-white">Drag and drop files here</p>
        <p className="text-gray-400">or</p>
        <button className="text-blue-300 hover:underline">Browse files</button>
        <input type="file" className="hidden" />
      </div>
    </div>
  );
};

export default MilFileUploader;
