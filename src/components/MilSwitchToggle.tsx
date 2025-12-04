import { useState } from 'react';
import ComponentWrapper from './ComponentWrapper';

const MilSwitchToggle = () => {
    const [isOn, setIsOn] = useState(true);
    const toggleSwitch = () => setIsOn(prev => !prev);

    const frameStyle = {
        background: 'linear-gradient(145deg, #2e3135, #1a1c1e)',
        boxShadow: `
            inset 0 2px 3px rgba(255, 255, 255, 0.05),
            inset 0 -2px 5px rgba(0, 0, 0, 0.8),
            0 10px 20px rgba(0, 0, 0, 0.6),
            0 5px 10px rgba(0, 0, 0, 0.4)
        `,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
        borderRight: '1px solid rgba(0, 0, 0, 0.5)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.6)',
    };

    const primaryStyle = `
        bg-gradient-to-b from-[#3a3d40] to-[#1f2123] 
        text-white
        border-[#0f1011] active:border-t-2 active:border-[#4a4d50]
        hover:from-[#4a4d50] hover:to-[#2f3133]
    `;

    return (
        <ComponentWrapper title="Switch Toggle (Industrial)" description="Hardware-inspired toggle switch with frame styling and realistic metallic gray for active state.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 flex items-center justify-between">
                    <span className="glowing-text font-mono font-bold text-sm uppercase tracking-widest">SYSTEM_NOTIFICATIONS</span>
                    <button
                        onClick={toggleSwitch}
                        className={`relative w-16 h-8 rounded-md transition-all duration-300 border-b-4 active:border-b-2
                            ${isOn ? primaryStyle : 'bg-gradient-to-b from-[#464B3B] to-[#2C3023] border-[#1E2119]'}
                        `}
                        style={isOn ? {
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                        } : {
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                        }}
                    >
                        <div
                            className={`absolute top-1 w-6 h-6 rounded-md transition-all duration-300 bg-[#3C3C3C] border border-black/50
                                ${isOn ? 'translate-x-9 left-0' : 'translate-x-1 left-0'}
                            `}
                            style={{
                                boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.1),inset 0 -1px 1px rgba(0,0,0,0.3)'
                            }}
                        >
                        </div>
                    </button>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilSwitchToggle;

