import { useState } from 'react';
import { Sliders, Lock, ChevronDown } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { militaryTheme } from '../constants/styles';

const MilAccordionControl = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const items = [
        { title: "Configuration", icon: Sliders, content: "Review and update system parameters and core application settings here. This section is often hidden for brevity." },
        { title: "Security", icon: Lock, content: "Access encryption protocols, audit logs, and authentication details. Access control is critical." },
    ];

    const primaryStyle = `
        bg-gradient-to-b from-[#3a3d40] to-[#1f2123] 
        text-white
        border-[#0f1011] active:border-t-2 active:border-[#4a4d50]
    `;

    return (
        <ComponentWrapper title="Accordion (Industrial)" description="Hardware-inspired accordion with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={militaryTheme.frame}>
                <div className="rounded-md p-3 space-y-3" style={militaryTheme.bezel}>
                    <h3 className="glowing-text font-mono font-bold text-sm uppercase tracking-widest">SETTINGS_GROUP</h3>
                    {items.map((item, index) => {
                        const ItemIcon = item.icon;
                        const isOpen = openIndex === index;
                        return (
                            <div key={index} className="overflow-hidden">
                                <button
                                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                    className={`w-full flex justify-between items-center px-5 py-3 rounded-md font-mono font-bold text-sm uppercase tracking-widest border-b-4 active:border-b-2 transition-all duration-200
                                        ${isOpen ? primaryStyle : 'bg-transparent border-transparent hover:bg-green-500/10 glowing-text'}
                                    `}
                                    style={isOpen ? {
                                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                                    } : {}}
                                >
                                    <span className="flex items-center gap-3">
                                        <ItemIcon className={`w-4 h-4 transition-colors ${isOpen ? 'text-white' : 'text-green-400'}`} style={!isOpen ? {textShadow: '0 0 5px #3f3'} : {}} />
                                        {item.title.toUpperCase()}
                                    </span>
                                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''} text-green-400`} style={{textShadow: '0 0 5px #3f3'}} />
                                </button>
                                <div
                                    className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-24 opacity-100 pt-2' : 'max-h-0 opacity-0 pt-0'}`}
                                >
                                    <div className="px-5 py-4 glowing-text font-mono text-sm rounded-md opacity-70 uppercase tracking-wider" style={militaryTheme.bezel}>
                                        {item.content.toUpperCase()}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilAccordionControl;
