import { useState } from 'react';
import { Square, Circle, MapPin } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, VOLUMETRIC_ACTIVE_STYLE } from '../constants/styles';

const SegmentedControl = () => {
    const [active, setActive] = useState('Square');
    const options = [
        { label: 'Square', icon: Square },
        { label: 'Circle', icon: Circle },
        { label: 'Map', icon: MapPin },
    ];

    return (
        <ComponentWrapper title="14. Segmented Control" description="A set of mutual-exclusive buttons used as an input control for selection between 2-3 options.">
            <div className={`p-1 rounded-xl ${INNER_WELL_STYLE} flex space-x-1 w-full`}>
                {options.map((option) => {
                    const isActive = active === option.label;
                    const Icon = option.icon;
                    return (
                        <button
                            key={option.label}
                            onClick={() => setActive(option.label)}
                            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                                flex items-center justify-center gap-2
                                ${isActive
                                    ? `${VOLUMETRIC_ACTIVE_STYLE} text-white`
                                    : 'text-neutral-400 hover:bg-white/5'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {option.label}
                        </button>
                    );
                })}
            </div>
        </ComponentWrapper>
    );
};

export default SegmentedControl;
