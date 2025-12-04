import { INNER_WELL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const ProgressBar = () => {
    const progress = 75; // Example value
    const isSuccess = progress === 100;
    const barColor = isSuccess ? 'bg-green-500' : 'bg-orange-500';

    return (
        <ComponentWrapper title="19. Progress Bar" description="Visual indicator for the completion status of a task or data loading process.">
            <div className="space-y-3">
                <div className="flex justify-between items-center text-sm font-medium text-white/70">
                    <span>Processing Artifacts</span>
                    <span className={isSuccess ? 'text-green-400' : 'text-orange-400'}>{progress}%</span>
                </div>
                <div className={`w-full h-4 rounded-full overflow-hidden ${INNER_WELL_STYLE}`}>
                    <div
                        className={`h-full rounded-full transition-all duration-500 ease-out ${barColor} shadow-lg shadow-orange-500/30`}
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default ProgressBar;
