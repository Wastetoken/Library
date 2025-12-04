import { Info } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { militaryTheme } from '../constants/styles';

const MilTooltip = () => {
    const primaryStyle = `
        bg-gradient-to-b from-[#3a3d40] to-[#1f2123] 
        text-white
        border-[#0f1011] active:border-t-2 active:border-[#4a4d50]
    `;

    return (
        <ComponentWrapper title="Tooltip (Industrial)" description="Hardware-inspired tooltip with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={militaryTheme.frame}>
                <div className="rounded-md p-3 relative inline-block group" style={militaryTheme.bezel}>
                    <button className={`px-4 py-2 rounded-md font-mono font-bold text-sm uppercase tracking-widest border-b-4 active:border-b-2 ${primaryStyle}`} style={{
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                    }}>
                        HOVER_FOR_DETAILS
                    </button>
                    <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-3 rounded-md z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100 whitespace-nowrap terminal-screen glowing-text font-mono text-xs uppercase tracking-wider`}>
                        <div className="flex items-center gap-1.5">
                            <Info className="w-3 h-3 text-green-400" style={{textShadow: '0 0 5px #3f3'}} />
                            DATA_CACHED_FOR_60_SECONDS
                        </div>
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8" style={{borderTopColor: '#0a140a'}}></div>
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilTooltip;
