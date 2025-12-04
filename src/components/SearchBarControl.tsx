import { useState } from 'react';
import { Search, X } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE } from '../constants/styles';

const SearchBarControl = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    return (
        <ComponentWrapper title="18. Search Bar" description="A prominent, volumetric input designed specifically for system-wide search functionality.">
            <div
                className={`flex items-center rounded-full overflow-hidden transition-all duration-300 p-1 ${INNER_WELL_STYLE}
                ${isFocused ? 'shadow-[0_0_8px_rgba(255,107,0,0.4)] border-orange-500/30' : 'border-white/5'}`}
            >
                <div className="p-2 text-neutral-500">
                    <Search className="w-5 h-5" />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Search artifacts, users, and logs..."
                    className="flex-1 bg-transparent text-white focus:outline-none placeholder-neutral-600 text-[15px] px-2 py-2"
                />
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        className="p-2 text-neutral-500 hover:text-white transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>
        </ComponentWrapper>
    );
};

export default SearchBarControl;
