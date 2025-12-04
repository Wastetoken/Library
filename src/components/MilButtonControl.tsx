import { useState } from 'react';
import { Zap, AlertTriangle } from 'lucide-react';
import { militaryTheme } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const MilButtonControl = () => {
  const [isHovered, setIsHovered] = useState(false);

  const frameStyle = {
    background: 'linear-gradient(to bottom, #2a2a2a, #1a1a1a)',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px black',
    padding: '4px',
    borderRadius: '8px',
  };

  const bezelStyle = {
    borderTop: '1px solid #444',
    borderRadius: '8px',
    padding: '16px',
  };

  const baseStyle = 'px-6 py-3 rounded-xl text-large font-bold transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2';
  const primaryStyle = 'bg-orange-700/60 border-orange-500/30 text-white';
  
  const primaryShadowStyle = {
    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -2px 4px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.6), 0 8px 16px rgba(0,0,0,0.4), 0 0 24px rgba(255,107,0,0.4)'
  };
  
  const primaryHoverShadowStyle = {
    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.25), inset 0 -2px 4px rgba(0,0,0,0.4), 0 6px 12px rgba(0,0,0,0.7), 0 12px 24px rgba(0,0,0,0.5), 0 0 32px rgba(255,107,0,0.6)'
  };

  const secondaryStyle = 'bg-[#3C3C3C] border border-black/50 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1),inset_0_-1px_1px_rgba(0,0,0,0.3)] text-neutral-200 hover:bg-[#4a4a4a]';
  const tertiaryStyle = 'bg-grey-700/60 border-red-500/30 shadow-[0_4px_12px_rgba(27,27,27,3.6),inset_0_1px_2px_rgba(255,255,255,0.3)] text-white hover:bg-grey-600/70';
  const disabledStyle = 'bg-[#333333] border border-black/50 text-neutral-600 cursor-not-allowed shadow-none opacity-80';

  return (
    <ComponentWrapper
      title="Button Control (Military)"
      description="Essential interactive element with military hardware frame styling, featuring primary, secondary, and danger states."
    >
      <div style={frameStyle}>
        <div style={bezelStyle}>
          <div className="flex flex-col space-y-4">
            <button 
              className={`${baseStyle} ${primaryStyle}`}
              style={isHovered ? primaryHoverShadowStyle : primaryShadowStyle}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Zap className="w-4 h-4" /> Primary Action
            </button>
            <button className={`${baseStyle} ${secondaryStyle}`}>
              Secondary Action
            </button>
            <button className={`${baseStyle} ${tertiaryStyle}`}>
              <AlertTriangle className="w-4 h-4" /> Danger Zone
            </button>
            <button disabled className={`${baseStyle} ${disabledStyle}`}>
              Disabled State
            </button>
          </div>
        </div>
      </div>
    </ComponentWrapper>
  );
};

export default MilButtonControl;