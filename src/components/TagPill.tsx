import { Tag } from 'lucide-react';
import { BUTTON_PILL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const TagPill = () => (
    <ComponentWrapper title="26. Tag / Pill" description="Small, descriptive labels used for categorization, status, or keyword representation.">
        <div className="flex gap-3 flex-wrap">
            <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${BUTTON_PILL_STYLE} text-white bg-orange-700/50 border-orange-500/30`}>
                <Tag className="w-3 h-3" />
                V-Core
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${BUTTON_PILL_STYLE} text-neutral-300 bg-neutral-700/50 border-neutral-500/30`}>
                BETA
            </div>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${BUTTON_PILL_STYLE} text-red-300 bg-red-700/50 border-red-500/30`}>
                HIGH PRIORITY
            </div>
        </div>
    </ComponentWrapper>
);

export default TagPill;
