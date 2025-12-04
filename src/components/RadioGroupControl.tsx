import { useState } from 'react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, VOLUMETRIC_ACTIVE_STYLE } from '../constants/styles';

const RadioGroupControl = () => {
    const [selected, setSelected] = useState('Premium');
    const options = ['Standard (Free)', 'Premium ($10/mo)', 'Elite ($50/mo)'];

    return (
        <ComponentWrapper title="4. Radio Group" description="Exclusive selection controls styled with deep wells and a bright active indicator.">
            <div className="space-y-3">
                <h3 className="text-white/70 text-sm font-medium uppercase tracking-widest">Plan Selection</h3>
                {options.map((option) => (
                    <div
                        key={option}
                        onClick={() => setSelected(option)}
                        className="flex items-center justify-between cursor-pointer group p-3 rounded-xl bg-[#1D1D1D]/50 border border-white/5 shadow-inner transition-colors hover:bg-[#2A2A2A]"
                    >
                        <span className={`font-medium text-[14px] tracking-wide transition-colors ${selected === option ? 'text-orange-400' : 'text-neutral-400 group-hover:text-neutral-200'}`}>
                            {option}
                        </span>
                        <div className={`relative w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200 ${INNER_WELL_STYLE}
                            ${selected === option ? VOLUMETRIC_ACTIVE_STYLE : ''}`}
                        >
                            <div className={`w-3 h-3 rounded-full transition-all duration-200 bg-orange-400 shadow-[0_0_8px_#fb923c]
                                ${selected === option ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </ComponentWrapper>
    );
};

export default RadioGroupControl;
