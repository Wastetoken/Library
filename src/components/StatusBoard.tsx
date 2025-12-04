import { RefreshCw } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const StatusBoard = () => {
    const statusItems = [
        { name: "Auth Service", state: "Operational", color: "green" },
        { name: "Data Pipeline", state: "Degraded", color: "orange" },
        { name: "Global CDN", state: "Maintenance", color: "orange" },
    ];

    return (
        <ComponentWrapper title="30. Status Board" description="A dedicated component for displaying the operational status of multiple critical system services." maxWidth="max-w-xl">
            <div className="space-y-4">
                <h3 className="text-white text-lg font-bold flex items-center gap-2"><RefreshCw className="w-5 h-5 text-green-400" /> Current System Health</h3>
                {statusItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-4 rounded-xl bg-[#2A2A2A] shadow-inner border border-white/5">
                        <span className="text-white font-medium">{item.name}</span>
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${
                                item.color === 'green' ? 'bg-green-500 shadow-green-500/50' :
                                item.color === 'orange' ? 'bg-orange-500 shadow-orange-500/50' :
                                'bg-orange-500 shadow-orange-500/50'
                            } shadow-md`}></div>
                            <span className={`text-sm font-semibold ${
                                item.color === 'green' ? 'text-green-400' :
                                item.color === 'orange' ? 'text-orange-400' :
                                'text-orange-400'
                            }`}>
                                {item.state}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </ComponentWrapper>
    );
};

export default StatusBoard;
