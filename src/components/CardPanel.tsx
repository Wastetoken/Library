import { Layout } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const CardPanel = () => (
    <ComponentWrapper title="10. Card / Panel" description="The base container element. Used to group related content, featuring the signature volumetric shadow and border." maxWidth="max-w-xl">
        <h3 className="text-white text-lg font-bold flex items-center gap-2 mb-2"><Layout className="w-5 h-5 text-orange-400" /> System Metrics</h3>
        <p className="text-neutral-400 text-sm mb-4">A simple card showcasing CPU usage and current temperature reading.</p>
        <div className="flex justify-between items-center text-white/90 p-4 rounded-xl bg-[#2A2A2A] shadow-inner">
            <span className="font-medium">CPU Load</span>
            <span className="font-mono text-orange-400">45%</span>
        </div>
        <div className="mt-3 flex justify-between items-center text-white/90 p-4 rounded-xl bg-[#2A2A2A] shadow-inner">
            <span className="font-medium">Temp</span>
            <span className="font-mono text-red-400">58°C</span>
        </div>
    </ComponentWrapper>
);

export default CardPanel;
