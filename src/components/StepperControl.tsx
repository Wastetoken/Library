import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, BUTTON_PILL_STYLE, VOLUMETRIC_ACTIVE_STYLE } from '../constants/styles';

const StepperControl = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const steps = ['Setup', 'Configuration', 'Verification', 'Deployment'];

    const StepIndicator = ({ index, label }: { index: number, label: string }) => {
        const isActive = index === currentStep;
        const isComplete = index < currentStep;

        return (
            <div className="flex flex-col items-center">
                <div className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${INNER_WELL_STYLE}
                    ${isActive ? VOLUMETRIC_ACTIVE_STYLE : 
                      isComplete ? 'bg-green-600 border-green-500/50 shadow-lg shadow-green-600/40' : 
                      'bg-[#3C3C3C] border-neutral-600'
                    }`}
                >
                    {isComplete ? <Check className="w-4 h-4 text-white" /> : <span className="text-white text-sm">{index}</span>}
                </div>
                <div className={`mt-2 text-xs font-medium whitespace-nowrap ${isActive ? 'text-white' : 'text-neutral-500'}`}>
                    {label}
                </div>
            </div>
        );
    };

    return (
        <ComponentWrapper 
            title="Stepper" 
            description="Guides the user through a multi-step process, clearly indicating progress and current location." 
            maxWidth="max-w-xl"
        >
            <div className="space-y-6">
                <div className="flex justify-between items-center relative py-2">
                    {/* Connecting Line */}
                    <div className="absolute top-1/2 left-[calc(4%)] right-[calc(4%)] h-1 bg-[#3C3C3C] -translate-y-1/2 rounded-full">
                        <div 
                            className="absolute h-1 bg-orange-600 rounded-full transition-all duration-500" 
                            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                        ></div>
                    </div>

                    {steps.map((label, index) => (
                        <StepIndicator key={index} index={index + 1} label={label} />
                    ))}
                </div>
                
                <div className="pt-4 flex justify-between border-t border-white/5">
                    <button 
                        onClick={() => setCurrentStep(c => Math.max(1, c - 1))}
                        disabled={currentStep === 1}
                        className={`${BUTTON_PILL_STYLE} text-neutral-400 px-4 py-2 rounded-full disabled:opacity-30`}
                    >
                        <ChevronLeft className="w-4 h-4 inline mr-1"/> Previous
                    </button>
                    <button 
                        onClick={() => setCurrentStep(c => Math.min(steps.length, c + 1))}
                        disabled={currentStep === steps.length}
                        className={`${VOLUMETRIC_ACTIVE_STYLE} text-white px-4 py-2 rounded-full disabled:opacity-30`}
                    >
                        {currentStep === steps.length ? 'Finish' : 'Next Step'} <ChevronRight className="w-4 h-4 inline ml-1"/>
                    </button>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default StepperControl;
