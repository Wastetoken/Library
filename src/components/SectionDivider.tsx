import { INNER_WELL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const SectionDivider = () => (
    <ComponentWrapper title="28. Section Divider" description="A robust, visually-separated line to segment major areas of content.">
        <div className="w-full my-4">
            <div className="text-center text-neutral-600 text-[10px] uppercase tracking-[0.2em] mb-3">SYSTEM BOUNDARY</div>
            <div className={`w-full h-[2px] rounded-full ${INNER_WELL_STYLE}`}></div>
        </div>
    </ComponentWrapper>
);

export default SectionDivider;
