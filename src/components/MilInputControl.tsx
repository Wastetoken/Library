import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { militaryTheme } from '../constants/styles';

const MilInputControl = () => {
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [isError, setIsError] = useState(false);

    return (
        <ComponentWrapper title="Input Field (Industrial)" description="Hardware-inspired text input with frame and bezel styling, terminal green text, and monospaced font.">
            <div className="space-y-4">
                <label htmlFor="mil-text-input" className="glowing-text text-sm font-mono font-bold uppercase tracking-widest block mb-2">
                    SYSTEM_ID
                </label>
                <div className="w-full rounded-lg p-2" style={militaryTheme.frame}>
                    <div className="rounded-md p-1" style={militaryTheme.bezel}>
                        <div className={`terminal-screen rounded p-3 transition-all duration-300 ${isFocused ? 'border border-green-500/50' : ''} ${isError ? 'border border-red-500/50' : ''}`}>
                            <input
                                id="mil-text-input"
                                name="mil-text-input"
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
                                placeholder="0x2A19F"
                                className="w-full bg-transparent glowing-text focus:outline-none placeholder-green-500/30 text-[15px] font-mono uppercase"
                            />
                        </div>
                    </div>
                </div>
                {isError && (
                    <p className="text-red-400 font-mono text-xs flex items-center gap-1 mt-1 uppercase tracking-wider" style={{textShadow: '0 0 5px #ef4444'}}>
                        <AlertTriangle className="w-3 h-3" /> ERROR: MIN_LENGTH_3
                    </p>
                )}
            </div>
        </ComponentWrapper>
    );
};

export default MilInputControl;
