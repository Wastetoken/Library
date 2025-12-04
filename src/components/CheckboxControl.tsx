import { useState } from 'react';
import { Check } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, VOLUMETRIC_ACTIVE_STYLE, ACTIVE_FILL_STYLE } from '../constants/styles';

const CheckboxControl = () => {
    const [isChecked, setIsChecked] = useState(true);

    return (
        <ComponentWrapper title="3. Checkbox" description="A simple checkbox with a subtle volumetric indentation effect when unselected and a glow effect when active.">
            <div className="flex items-center gap-4 cursor-pointer group p-3" onClick={() => setIsChecked(!isChecked)}>
                <div className={`relative w-6 h-6 rounded-md transition-all duration-200 flex items-center justify-center ${INNER_WELL_STYLE}
                    ${isChecked ? VOLUMETRIC_ACTIVE_STYLE : ''}`}
                >
                    <div className={`w-4 h-4 rounded-sm flex items-center justify-center transition-all duration-200 ${ACTIVE_FILL_STYLE}
                    ${isChecked ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
                    >
                        <Check className="w-3 h-3 text-black" strokeWidth={4} />
                    </div>
                </div>
                <span className="text-white/90 font-medium text-[14px] tracking-wide select-none">
                    Accept data policy
                </span>
            </div>
        </ComponentWrapper>
    );
};

export default CheckboxControl;
