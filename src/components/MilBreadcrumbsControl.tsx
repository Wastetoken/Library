import React from 'react';
import { militaryTheme } from '../constants/styles';

const MilBreadcrumbsControl: React.FC = () => {
  const items = ['Home', 'Category', 'Current Page'];
  return (
    <div style={militaryTheme.frame}>
      <div style={militaryTheme.bezel} className="flex items-center space-x-2">
        {items.map((item, index) => (
          <React.Fragment key={item}>
            <span className="text-gray-300">{item}</span>
            {index < items.length - 1 && <span className="text-gray-500">{'>'}</span>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default MilBreadcrumbsControl;
