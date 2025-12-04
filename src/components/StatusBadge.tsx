import { BUTTON_PILL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const StatusBadge = () => (
    <ComponentWrapper title="27. Status Badge" description="Small, inline indicators to display the current state or status of an element or user.">
        <h3 className="text-white/70 text-sm font-medium uppercase tracking-widest mb-3">Runtime Status</h3>
        <div className="flex gap-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${BUTTON_PILL_STYLE} border-green-700/50`}>
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></div>
                <span className="text-[12px] font-bold text-white tracking-wider uppercase">ACTIVE</span>
            </div>
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${BUTTON_PILL_STYLE} border-red-700/50`}>
                <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_5px_#ef4444]"></div>
                <span className="text-[12px] font-bold text-white tracking-wider uppercase">ERROR</span>
            </div>
        </div>
    </ComponentWrapper>
);

export default StatusBadge;
