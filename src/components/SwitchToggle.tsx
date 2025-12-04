import { useState } from 'react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, VOLUMETRIC_ACTIVE_STYLE, BUTTON_PILL_STYLE } from '../constants/styles';

const SwitchToggle = () => {
    const [isOn, setIsOn] = useState(true);
    const toggleSwitch = () => setIsOn(prev => !prev);

    return (
        <ComponentWrapper title="2. Switch Toggle" description="A sleek, volumetric toggle switch for binary state control (on/off). Features a tactile pill-style thumb.">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#1D1D1D]/50 border border-white/5 shadow-inner">
                <span className="text-white/90 font-medium text-[14px] uppercase tracking-wide">System Notifications</span>
                <button
                    onClick={toggleSwitch}
                    className={`relative w-16 h-8 rounded-full transition-all duration-300 ${INNER_WELL_STYLE}
                        ${isOn ? VOLUMETRIC_ACTIVE_STYLE : ''}`}
                >
                    <div
                        className={`absolute top-1 w-6 h-6 rounded-full transition-all duration-300 ${BUTTON_PILL_STYLE}
                            ${isOn ? 'translate-x-9 bg-orange-500 left-0 shadow-lg shadow-orange-600/40' : 'translate-x-1 left-0 shadow-lg shadow-black/50'}`}
                    >
                    </div>
                </button>
            </div>
        </ComponentWrapper>
    );
};

export default SwitchToggle;
