import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilStepperControl = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const steps = ['Setup', 'Configuration', 'Verification', 'Deployment'];

    const frameStyle = {
        background: 'linear-gradient(145deg, #2e3135, #1a1c1e)',
        boxShadow: `
            inset 0 2px 3px rgba(255, 255, 255, 0.05),
            inset 0 -2px 5px rgba(0, 0, 0, 0.8),
            0 10px 20px rgba(0, 0, 0, 0.6),
            0 5px 10px rgba(0, 0, 0, 0.4)
        `,
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
        borderRight: '1px solid rgba(0, 0, 0, 0.5)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.6)',
    };

    const bezelStyle = {
        background: 'linear-gradient(to bottom, #222, #111)',
        boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.7), 0 1px 1px rgba(255,255,255,0.05)',
    };

    const primaryStyle = `
        bg-gradient-to-b from-[#3a3d40] to-[#1f2123] 
        text-white
        border-[#0f1011] active:border-t-2 active:border-[#4a4d50]
    `;

    const StepIndicator = ({ index, label }: { index: number, label: string }) => {
        const isActive = index === currentStep;
        const isComplete = index < currentStep;

        return (
            <div className="flex flex-col items-center">
                <div 
                    className={`relative w-8 h-8 rounded-md flex items-center justify-center transition-all duration-300 border-b-4 active:border-b-2
                        ${isActive ? primaryStyle : 
                          isComplete ? 'bg-gradient-to-b from-[#3f3] to-[#2a2] border-green-500' : 
                          'bg-gradient-to-b from-[#464B3B] to-[#2C3023] border-[#1E2119]'
                        }`}
                    style={isActive ? {
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                    } : isComplete ? {
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5), 0 0 10px rgba(0,255,0,0.5)'
                    } : {
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                    }}
                >
                    {isComplete ? <Check className="w-4 h-4 text-white" /> : <span className="glowing-text text-sm font-mono font-bold">{index}</span>}
                </div>
                <div className={`mt-2 text-xs font-mono font-bold whitespace-nowrap uppercase tracking-wider ${isActive ? 'glowing-text' : 'text-green-500/50'}`}>
                    {label.toUpperCase()}
                </div>
            </div>
        );
    };

    return (
        <ComponentWrapper 
            title="Stepper (Industrial)" 
            description="Hardware-inspired stepper with frame styling and terminal green completed steps." 
            maxWidth="max-w-xl"
        >
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 space-y-6" style={bezelStyle}>
                    <div className="flex justify-between items-center relative py-2">
                        <div className="absolute top-1/2 left-[calc(4%)] right-[calc(4%)] h-1 rounded-full" style={bezelStyle}>
                            <div 
                                className="absolute h-1 bg-green-500 rounded-full transition-all duration-500" 
                                style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`, boxShadow: '0 0 10px rgba(0,255,0,0.5)' }}
                            ></div>
                        </div>

                        {steps.map((label, index) => (
                            <StepIndicator key={index} index={index + 1} label={label} />
                        ))}
                    </div>
                    
                    <div className="pt-4 flex justify-between border-t border-green-500/20">
                        <button 
                            onClick={() => setCurrentStep(c => Math.max(1, c - 1))}
                            disabled={currentStep === 1}
                            className={`px-4 py-2 rounded-md font-mono font-bold text-sm uppercase tracking-widest border-b-4 active:border-b-2 bg-gradient-to-b from-[#464B3B] to-[#2C3023] border-[#1E2119] text-[#D4D4C8] disabled:opacity-30`}
                            style={{
                                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                            }}
                        >
                            <ChevronLeft className="w-4 h-4 inline mr-1"/> PREVIOUS
                        </button>
                        <button 
                            onClick={() => setCurrentStep(c => Math.min(steps.length, c + 1))}
                            disabled={currentStep === steps.length}
                            className={`px-4 py-2 rounded-md font-mono font-bold text-sm uppercase tracking-widest border-b-4 active:border-b-2 ${primaryStyle} disabled:opacity-30`}
                            style={{
                                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                            }}
                        >
                            {currentStep === steps.length ? 'FINISH' : 'NEXT_STEP'} <ChevronRight className="w-4 h-4 inline ml-1"/>
                        </button>
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilStepperControl;

