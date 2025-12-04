import { useState } from 'react';
import { Zap, AlertTriangle } from 'lucide-react';
import {
  VOLUMETRIC_ACTIVE_STYLE,
  VOLUMETRIC_HOVER_STYLE,
  BUTTON_PILL_STYLE,
} from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const ButtonControl = () => {
  const baseStyle =
    'px-6 py-3 rounded-xl text-large font-bold transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2';
  const primaryStyle = 'bg-orange-700/60 border-orange-500/30 text-white';
  
  const primaryShadowStyle = {
    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -2px 4px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.6), 0 8px 16px rgba(0,0,0,0.4), 0 0 24px rgba(255,107,0,0.4)'
  };
  
  const primaryHoverShadowStyle = {
    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.25), inset 0 -2px 4px rgba(0,0,0,0.4), 0 6px 12px rgba(0,0,0,0.7), 0 12px 24px rgba(0,0,0,0.5), 0 0 32px rgba(255,107,0,0.6)'
  };
  const secondaryStyle = `${BUTTON_PILL_STYLE} text-neutral-200 hover:bg-[#4a4a4a]`;
  const tertiaryStyle =
    'bg-grey-700/60 border-red-500/30 shadow-[0_4px_12px_rgba(27,27,27,3.6),inset_0_1px_2px_rgba(255,255,255,0.3)] text-white hover:bg-grey-600/70';
  const disabledStyle =
    'bg-[#333333] border border-black/50 text-neutral-600 cursor-not-allowed shadow-none opacity-80';

  const [isHovered, setIsHovered] = useState(false);

  return (
    <ComponentWrapper
      title="Button Control"
      description="Essential interactive element with primary, secondary, and danger states, emphasizing a deep, embossed appearance."
    >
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
    </ComponentWrapper>
  );
};

export default ButtonControl;
