import { Info } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { BUTTON_PILL_STYLE } from '../constants/styles';

const Tooltip = () => (
    <ComponentWrapper title="21. Tooltip" description="Provides contextual information on hover, using a clean, dark style that floats above other elements.">
        <div className="relative inline-block group">
            <button className={`${BUTTON_PILL_STYLE} text-white px-4 py-2 rounded-full`}>
                Hover for Details
            </button>
            <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-3 rounded-lg z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100 whitespace-nowrap
                bg-black border border-white/10 shadow-lg text-xs text-white`}>
                <div className="flex items-center gap-1.5">
                    <Info className="w-3 h-3 text-orange-400" />
                    Data is cached for 60 seconds.
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-black"></div>
            </div>
        </div>
    </ComponentWrapper>
);

export default Tooltip;
