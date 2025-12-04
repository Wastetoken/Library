import { useState } from 'react';
import { Search, X } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilSearchBarControl = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isFocused, setIsFocused] = useState(false);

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
        <ComponentWrapper title="Search Bar (Industrial)" description="Hardware-inspired search bar with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-1" style={bezelStyle}>
                    <div
                        className={`flex items-center rounded-md overflow-hidden transition-all duration-300 p-1 terminal-screen
                            ${isFocused ? 'border border-green-500/50' : ''}
                        `}
                    >
                        <div className="p-2 text-green-400" style={{textShadow: '0 0 5px #3f3'}}>
                            <Search className="w-5 h-5" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            placeholder="SEARCH_ARTIFACTS_USERS_LOGS"
                            className="flex-1 bg-transparent glowing-text font-mono uppercase tracking-wider focus:outline-none placeholder-green-500/30 text-[15px] px-2 py-2"
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="p-2 text-green-500/50 hover:text-red-400 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilSearchBarControl;


