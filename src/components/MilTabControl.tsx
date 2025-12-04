import { useState } from 'react';
import ComponentWrapper from './ComponentWrapper';

const MilTabControl = () => {
    const [activeTab, setActiveTab] = useState('Overview');
    const tabs = ['Overview', 'Config', 'Logs'];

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

    const bezelStyle = {
        background: 'linear-gradient(to bottom, #222, #111)',
        boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.7), 0 1px 1px rgba(255,255,255,0.05)',
    };

    const primaryStyle = `
        bg-gradient-to-b from-[#3a3d40] to-[#1f2123] 
        text-white
        border-[#0f1011] active:border-t-2 active:border-[#4a4d50]
        hover:from-[#4a4d50] hover:to-[#2f3133]
    `;

    const secondaryStyle = `
        bg-gradient-to-b from-[#464B3B] to-[#2C3023] 
        text-[#D4D4C8]
        border-[#1E2119] active:border-t-2 active:border-[#464B3B]
        hover:from-[#5A614A] hover:to-[#3C4033]
    `;

    return (
        <ComponentWrapper title="Tab Control (Industrial)" description="Hardware-inspired tabs with frame styling and realistic metallic gray for active state.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-1" style={bezelStyle}>
                    <div className="p-1 flex space-x-1">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex-1 px-4 py-2 rounded-md font-mono font-bold text-sm uppercase tracking-widest transition-all duration-200 border-b-4 active:border-b-2
                                    ${activeTab === tab ? primaryStyle : secondaryStyle}
                                `}
                                style={activeTab === tab ? {
                                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                                } : {
                                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                                }}
                            >
                                {tab.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <div className="mt-4 w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 terminal-screen">
                    <p className="glowing-text font-mono text-sm uppercase tracking-wider opacity-70">
                        CONTENT_FOR_{activeTab.toUpperCase()}_TAB
                    </p>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilTabControl;

