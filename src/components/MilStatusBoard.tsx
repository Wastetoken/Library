import { RefreshCw } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilStatusBoard = () => {
    const statusItems = [
        { name: "Auth Service", state: "Operational", color: "green" },
        { name: "Data Pipeline", state: "Degraded", color: "gray" },
        { name: "Global CDN", state: "Maintenance", color: "gray" },
    ];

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
        <ComponentWrapper title="Status Board (Industrial)" description="Hardware-inspired status board with frame styling and terminal green text." maxWidth="max-w-xl">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 space-y-4" style={bezelStyle}>
                    <h3 className="glowing-text font-mono font-bold text-lg uppercase tracking-widest flex items-center gap-2">
                        <RefreshCw className="w-5 h-5 text-green-400" style={{textShadow: '0 0 5px #3f3'}} />
                        CURRENT_SYSTEM_HEALTH
                    </h3>
                    {statusItems.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-4 rounded-md terminal-screen">
                            <span className="glowing-text font-mono font-bold uppercase tracking-widest">{item.name.toUpperCase()}</span>
                            <div className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-md ${
                                    item.color === 'green' ? 'bg-green-500' :
                                    item.color === 'gray' ? 'bg-neutral-500' :
                                    'bg-neutral-500'
                                }`} style={{
                                    boxShadow: item.color === 'green' ? '0 0 10px rgba(0,255,0,0.5)' : 'none'
                                }}></div>
                                <span className={`font-mono font-bold text-sm uppercase tracking-wider ${
                                    item.color === 'green' ? 'glowing-text' :
                                    item.color === 'gray' ? 'text-neutral-400' :
                                    'text-neutral-400'
                                }`}>
                                    {item.state.toUpperCase()}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilStatusBoard;

