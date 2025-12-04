import { AlertTriangle, X } from 'lucide-react';
import { INNER_WELL_STYLE, BUTTON_PILL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const AlertNotification = () => (
    <ComponentWrapper title="23. Alert Notification" description="A prominent, dismissible component used to display critical or important, non-intrusive system messages.">
        <div
            className={`relative w-full rounded-[20px] p-4 border border-orange-500/30 flex items-start gap-4 ${INNER_WELL_STYLE}`}
        >
            <div className={`p-2 rounded-full ${BUTTON_PILL_STYLE}`}>
                <AlertTriangle className="w-5 h-5 text-orange-400" />
            </div>
            <div className="flex-1 pt-1.5">
                <h4 className="text-white text-sm font-bold tracking-wide uppercase mb-1">Critical Warning</h4>
                <p className="text-neutral-400 text-xs leading-relaxed">System capacity is nearing the threshold defined in your plan. Optimize resources now.</p>
            </div>
            <button className="text-neutral-600 hover:text-white pt-1"><X className="w-4 h-4" /></button>
        </div>
    </ComponentWrapper>
);

export default AlertNotification;
