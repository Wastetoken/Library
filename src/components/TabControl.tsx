import { useState } from 'react';
import ComponentWrapper from './ComponentWrapper';
import { INNER_WELL_STYLE, VOLUMETRIC_ACTIVE_STYLE } from '../constants/styles';

const TabControl = () => {
    const [activeTab, setActiveTab] = useState('Overview');
    const tabs = ['Overview', 'Config', 'Logs'];

    return (
        <ComponentWrapper title="11. Tab Control" description="A horizontal navigation set for swapping between related views, utilizing the volumetric active style.">
            <div className={`p-1.5 rounded-xl ${INNER_WELL_STYLE} flex space-x-1`}>
                {tabs.map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                            ${activeTab === tab
                                ? `${VOLUMETRIC_ACTIVE_STYLE} text-white`
                                : 'text-neutral-400 hover:bg-white/5'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>
            <div className="mt-4 p-4 text-neutral-400 text-sm rounded-xl border border-white/5 bg-[#1A1A1A]">
                Content for {activeTab} tab.
            </div>
        </ComponentWrapper>
    );
};

export default TabControl;
