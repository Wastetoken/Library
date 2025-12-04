import ComponentWrapper from './ComponentWrapper';

const MilSectionDivider = () => {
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
        <ComponentWrapper title="Section Divider (Industrial)" description="Hardware-inspired divider with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 my-4" style={bezelStyle}>
                    <div className="text-center glowing-text font-mono text-[10px] uppercase tracking-[0.2em] mb-3 opacity-70">SYSTEM_BOUNDARY</div>
                    <div className="w-full h-[2px] rounded-full terminal-screen"></div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilSectionDivider;


