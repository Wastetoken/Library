import ComponentWrapper from './ComponentWrapper';

const MilProgressBar = () => {
    const progress = 75;
    const isSuccess = progress === 100;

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
        <ComponentWrapper title="Progress Bar (Industrial)" description="Hardware-inspired progress bar with frame styling and terminal green fill.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 space-y-3" style={bezelStyle}>
                    <div className="flex justify-between items-center text-sm font-mono font-bold uppercase tracking-widest glowing-text">
                        <span>PROCESSING_ARTIFACTS</span>
                        <span className={isSuccess ? 'text-green-400' : 'text-neutral-400'} style={isSuccess ? {textShadow: '0 0 5px #3f3'} : {}}>
                            {progress}%
                        </span>
                    </div>
                    <div className="w-full h-4 rounded-md overflow-hidden terminal-screen">
                        <div
                            className={`h-full rounded-md transition-all duration-500 ease-out ${isSuccess ? 'bg-green-500' : 'bg-neutral-600'}`}
                            style={{ 
                                width: `${progress}%`,
                                boxShadow: isSuccess ? '0 0 10px rgba(0,255,0,0.5)' : 'none'
                            }}
                        ></div>
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilProgressBar;

