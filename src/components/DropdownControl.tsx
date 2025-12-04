import { useState } from 'react';
import { ChevronDown, User, Settings, LogOut } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { BUTTON_PILL_STYLE, INNER_WELL_STYLE } from '../constants/styles';

const DropdownControl = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState('Profile Settings');
    const items = [{ label: 'Profile Settings', icon: User }, { label: 'System Prefs', icon: Settings }, { label: 'Log Out', icon: LogOut }];
    const selectedItem = items.find(i => i.label === selected);
    const IconComponent = selectedItem ? selectedItem.icon : User;

    return (
        <ComponentWrapper title="1. Dropdown Menu" description="A context-aware dropdown control featuring selected item iconography and smooth volumetric styling for navigation.">
            <div className="relative">
                <h3 className="text-white/70 text-sm font-medium mb-2 uppercase tracking-widest">Select Action</h3>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-full flex items-center justify-between rounded-full p-3 px-5 text-white/90 font-medium text-[14px] tracking-wide transition-all active:scale-[0.99] ${BUTTON_PILL_STYLE}`}
                >
                    <span className="flex items-center gap-2">
                        <IconComponent className="w-4 h-4 text-neutral-400" />
                        {selected}
                    </span>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''} text-neutral-400`} />
                </button>
                {isOpen && (
                    <div className={`absolute top-full mt-2 w-full rounded-[20px] p-2 z-30 ${INNER_WELL_STYLE} animate-in fade-in slide-in-from-top-1`} style={{ boxShadow: '0 8px 15px rgba(0,0,0,0.5), inset 0 1px 3px rgba(255,255,255,0.1)' }}>
                        {items.map((item) => {
                            const ItemIcon = item.icon;
                            return (
                                <div
                                    key={item.label}
                                    onClick={() => { setSelected(item.label); setIsOpen(false); }}
                                    className="flex items-center gap-3 px-4 py-3 rounded-[14px] text-white/70 text-[13px] font-medium tracking-wide hover:bg-[#3C3C3C] hover:text-white cursor-pointer transition-colors"
                                >
                                    <ItemIcon className="w-4 h-4 text-neutral-500" />
                                    {item.label}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </ComponentWrapper>
    );
};

export default DropdownControl;
