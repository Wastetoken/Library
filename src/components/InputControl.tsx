import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE } from '../constants/styles';

const InputControl = () => {
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [isError, setIsError] = useState(false);

    return (
        <ComponentWrapper title="7. Input Field" description="A text input that uses the deep inner-well style and provides visual feedback for focus and error states.">
            <div className="space-y-4">
                <label htmlFor="text-input" className="text-white/70 text-sm font-medium uppercase tracking-widest block mb-2">System ID</label>
                <div
                    className={`rounded-xl overflow-hidden transition-all duration-300 ${INNER_WELL_STYLE} 
                    ${isFocused ? 'shadow-[0_0_8px_rgba(255,107,0,0.4)] border-orange-500/30' : 'border-white/5'}
                    ${isError ? 'shadow-[0_0_8px_rgba(239,68,68,0.6)] border-red-500/50' : ''}`}
                >
                    <input
                        id="text-input"
                        name="text-input"
                        type="text"
                        value={value}
                        onChange={(e) => {
                            setValue(e.target.value);
                            if (e.target.value.length > 0 && e.target.value.length < 3) {
                                setIsError(true);
                            } else {
                                setIsError(false);
                            }
                        }}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="e.g., 0x2A19F"
                        className="w-full p-3 bg-transparent text-white focus:outline-none placeholder-neutral-600 text-[15px]"
                    />
                </div>
                {isError && (
                    <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3 h-3" /> Input must be at least 3 characters.
                    </p>
                )}
            </div>
        </ComponentWrapper>
    );
};

export default InputControl;
