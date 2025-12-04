import { useState } from 'react';
import ComponentWrapper from './ComponentWrapper';

const MilRadioGroupControl = () => {
    const [selected, setSelected] = useState('Premium');
    const options = ['Standard (Free)', 'Premium ($10/mo)', 'Elite ($50/mo)'];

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

    return (
        <ComponentWrapper title="Radio Group (Industrial)" description="Hardware-inspired radio group with frame styling and terminal green active indicator.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 space-y-3">
                    <h3 className="glowing-text font-mono font-bold text-sm uppercase tracking-widest">PLAN_SELECTION</h3>
                    {options.map((option) => (
                        <div
                            key={option}
                            onClick={() => setSelected(option)}
                            className="flex items-center justify-between cursor-pointer group p-3 rounded-md transition-all duration-200"
                            style={{
                                background: selected === option 
                                    ? 'linear-gradient(to bottom, #222, #111)' 
                                    : 'transparent',
                                boxShadow: selected === option 
                                    ? 'inset 0 3px 6px rgba(0,0,0,0.7), 0 1px 1px rgba(255,255,255,0.05)' 
                                    : 'none'
                            }}
                        >
                            <span className={`font-mono text-sm uppercase tracking-wider transition-colors 
                                ${selected === option ? 'glowing-text font-bold' : 'text-neutral-400 group-hover:text-green-400/70'}`}>
                                {option.toUpperCase()}
                            </span>
                            <div 
                                className={`relative w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 border-b-4 active:border-b-2
                                    ${selected === option 
                                        ? 'bg-gradient-to-b from-[#3a3d40] to-[#1f2123] border-[#0f1011]' 
                                        : 'bg-gradient-to-b from-[#464B3B] to-[#2C3023] border-[#1E2119]'
                                    }`}
                                style={selected === option ? {
                                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                                } : {
                                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                                }}
                            >
                                <div 
                                    className={`w-3 h-3 rounded-full transition-all duration-200 glowing-text
                                        ${selected === option ? 'opacity-100 scale-100 bg-green-400' : 'opacity-0 scale-50'}`}
                                    style={selected === option ? {textShadow: '0 0 5px #3f3'} : {}}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilRadioGroupControl;

