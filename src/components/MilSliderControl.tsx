import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilSliderControl = () => {
    const [value, setValue] = useState(65);
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => setValue(Number(event.target.value));
    const isMuted = value < 5;
    const visualFillWidth = `${value}%`;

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

    return (
        <ComponentWrapper title="Slider Control (Industrial)" description="Hardware-inspired slider with frame styling, terminal green fill, and realistic metallic thumb.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 flex items-center gap-4">
                    <div className={`transition-colors duration-200 ${isMuted ? 'text-red-500' : 'text-green-400'}`} style={isMuted ? {textShadow: '0 0 5px #ef4444'} : {textShadow: '0 0 5px #3f3'}}>
                        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                    </div>
                    <div className="flex-1 relative h-6 flex items-center">
                        <div className="absolute left-0 h-3 w-full rounded-full pointer-events-none" style={bezelStyle}></div>
                        <div 
                            className={`absolute left-0 h-3 rounded-full pointer-events-none transition-all duration-100 ${isMuted ? 'bg-red-500/50' : 'bg-green-500/50'}`} 
                            style={{ width: visualFillWidth, zIndex: 5 }}
                        ></div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={value}
                            onChange={handleChange}
                            className={`w-full h-6 appearance-none cursor-pointer relative z-10 transition-colors duration-200 bg-transparent
                                [&::-webkit-slider-runnable-track]:h-3 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-transparent 
                                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6
                                [&::-webkit-slider-thumb]:rounded-md [&::-webkit-slider-thumb]:bg-gradient-to-b [&::-webkit-slider-thumb]:from-[#3a3d40] [&::-webkit-slider-thumb]:to-[#1f2123]
                                [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-[#0f1011] [&::-webkit-slider-thumb]:border-b-4
                                [&::-webkit-slider-thumb]:shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_3px_rgba(0,0,0,0.5)]
                                [&::-webkit-slider-thumb]:-translate-y-[6px]
                                [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-md
                                [&::-moz-range-thumb]:bg-gradient-to-b [&::-moz-range-thumb]:from-[#3a3d40] [&::-moz-range-thumb]:to-[#1f2123]
                                [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-[#0f1011] [&::-moz-range-thumb]:border-b-4
                                [&::-moz-range-thumb]:shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),0_2px_3px_rgba(0,0,0,0.5)]
                                [&::-moz-range-thumb]:-translate-y-[6px]`}
                        />
                    </div>
                    <span className="glowing-text font-mono font-bold text-lg w-12 text-right uppercase">{value}%</span>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilSliderControl;

