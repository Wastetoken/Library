import ComponentWrapper from './ComponentWrapper';

const MilStatusBadge = () => {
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
        <ComponentWrapper title="Status Badge (Industrial)" description="Hardware-inspired status badges with frame styling and terminal green active indicator.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 space-y-3" style={bezelStyle}>
                    <h3 className="glowing-text font-mono font-bold text-sm uppercase tracking-widest">RUNTIME_STATUS</h3>
                    <div className="flex gap-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-mono font-bold text-xs uppercase tracking-widest border-b-4 border-green-900 bg-gradient-to-b from-green-800 to-green-900 glowing-text" style={{
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)'
                        }}>
                            <div className="w-2 h-2 rounded-full bg-green-500" style={{boxShadow: '0 0 10px #3f3'}}></div>
                            ACTIVE
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md font-mono font-bold text-xs uppercase tracking-widest border-b-4 border-red-900 bg-gradient-to-b from-red-800 to-red-900 text-red-300" style={{
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)'
                        }}>
                            <div className="w-2 h-2 rounded-full bg-red-500" style={{boxShadow: '0 0 10px #ef4444'}}></div>
                            ERROR
                        </div>
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilStatusBadge;


