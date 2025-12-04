import { useState } from 'react';
import { Sliders, Lock, ChevronDown } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { BUTTON_PILL_STYLE, VOLUMETRIC_ACTIVE_STYLE, INNER_WELL_STYLE } from '../constants/styles';

const AccordionControl = () => {
    const [openIndex, setOpenIndex] = useState(0);
    const items = [
        { title: "Configuration", icon: Sliders, content: "Review and update system parameters and core application settings here. This section is often hidden for brevity." },
        { title: "Security", icon: Lock, content: "Access encryption protocols, audit logs, and authentication details. Access control is critical." },
    ];

    return (
        <ComponentWrapper title="15. Accordion" description="A space-saving component for displaying hierarchical or sectioned content, focusing on a single item at a time.">
            <div className="space-y-3">
                <h3 className="text-white/70 text-sm font-medium uppercase tracking-widest">Settings Group</h3>
                {items.map((item, index) => {
                    const ItemIcon = item.icon;
                    const isOpen = openIndex === index;
                    return (
                        <div key={index} className="overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                className={`w-full flex justify-between items-center px-5 py-3 rounded-full border transition-all duration-200
                                ${isOpen
                                        ? `${BUTTON_PILL_STYLE} ${VOLUMETRIC_ACTIVE_STYLE} bg-[#505050]`
                                        : 'bg-transparent border-transparent hover:bg-white/5'} focus:outline-none`}
                            >
                                <span className="flex items-center gap-3 text-white/90 font-medium text-[13px] tracking-wide">
                                    <ItemIcon className={`w-4 h-4 transition-colors ${isOpen ? 'text-orange-300' : 'text-neutral-500'}`} />
                                    {item.title}
                                </span>
                                <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                            <div
                                className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-24 opacity-100 pt-2' : 'max-h-0 opacity-0 pt-0'}`}
                            >
                                <div className={`px-5 py-4 text-neutral-400 text-sm rounded-[16px] ${INNER_WELL_STYLE}`}>
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </ComponentWrapper>
    );
};

export default AccordionControl;
