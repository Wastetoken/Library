import { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE } from '../constants/styles';

const SliderControl = () => {
    const [value, setValue] = useState(65);
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => setValue(Number(event.target.value));
    const isMuted = value < 5;
    const visualFillWidth = `${value}%`;
    const fillColor = isMuted ? 'bg-red-500/50' : 'bg-green-500/50';

    return (
        <ComponentWrapper title="5. Slider Control" description="A range input with dynamic color coding for status (e.g., green for healthy, red for warning) and a prominent thumb.">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full transition-colors duration-200 ${isMuted ? 'text-red-500' : 'text-green-500'}`}>
                    {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                </div>
                <div className="flex-1 relative h-6 flex items-center">
                    <div className={`absolute left-0 h-3 w-full rounded-full pointer-events-none transition-all duration-100 ${INNER_WELL_STYLE} opacity-50`} style={{ border: 'none' }}></div>
                    <div className={`absolute left-0 h-3 rounded-full pointer-events-none transition-all duration-100 ${fillColor}`} style={{ width: visualFillWidth, zIndex: 5 }}></div>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={value}
                        onChange={handleChange}
                        className={`w-full h-6 appearance-none cursor-pointer relative z-10 transition-colors duration-200 bg-transparent
                            [&::-webkit-slider-runnable-track]:h-3 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-transparent 
                            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6
                            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#3C3C3C] 
                            [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-black/50
                            [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.1)]
                            [&::-webkit-slider-thumb]:-translate-y-[6px]
                            [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:rounded-full
                            [&::-moz-range-thumb]:bg-[#3C3C3C] [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-black/50
                            [&::-moz-range-thumb]:shadow-[0_0_10px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.1)]
                            [&::-moz-range-thumb]:-translate-y-[6px]`}
                    />
                </div>
                <span className="text-white text-lg font-bold w-12 text-right">{value}%</span>
            </div>
        </ComponentWrapper>
    );
};

export default SliderControl;
