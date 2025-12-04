import { Tag } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilTagPill = () => {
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
        <ComponentWrapper title="Tag / Pill (Industrial)" description="Hardware-inspired tags with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 flex gap-3 flex-wrap" style={bezelStyle}>
                    <div className="inline-flex items-center gap-1 px-3 py-1 rounded-md font-mono font-bold text-xs uppercase tracking-widest border-b-4 border-[#0f1011] bg-gradient-to-b from-[#3a3d40] to-[#1f2123] glowing-text" style={{
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                    }}>
                        <Tag className="w-3 h-3" />
                        V-CORE
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-md font-mono font-bold text-xs uppercase tracking-widest border-b-4 border-[#1E2119] bg-gradient-to-b from-[#464B3B] to-[#2C3023] text-[#D4D4C8]" style={{
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                    }}>
                        BETA
                    </div>
                    <div className="inline-flex items-center px-3 py-1 rounded-md font-mono font-bold text-xs uppercase tracking-widest border-b-4 border-red-900 bg-gradient-to-b from-red-800 to-red-900 text-red-300" style={{
                        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)'
                    }}>
                        HIGH_PRIORITY
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilTagPill;

