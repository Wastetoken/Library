import ComponentWrapper from './ComponentWrapper';

const MilAvatarGroup = () => {
    const members = [
        { initial: 'A', color: 'bg-red-500' },
        { initial: 'B', color: 'bg-neutral-600' },
        { initial: 'C', color: 'bg-green-500' },
        { initial: 'D', color: 'bg-neutral-500' },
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
        <ComponentWrapper title="Avatar Group (Industrial)" description="Hardware-inspired avatar group with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-4 flex items-center" style={bezelStyle}>
                    <div className="flex -space-x-4">
                        {members.slice(0, 3).map((member, index) => (
                            <div 
                                key={index} 
                                className={`w-12 h-12 rounded-md flex items-center justify-center text-xl font-mono font-bold glowing-text border-2 border-[#1D1D1D] border-b-4 ${member.color}`}
                                style={{ 
                                    zIndex: members.length - index,
                                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)'
                                }}
                            >
                                {member.initial}
                            </div>
                        ))}
                        {members.length > 3 && (
                            <div 
                                className={`w-12 h-12 rounded-md flex items-center justify-center text-sm font-mono font-bold glowing-text border-2 border-[#1D1D1D] border-b-4 bg-gradient-to-b from-[#464B3B] to-[#2C3023]`}
                                style={{ 
                                    zIndex: 0,
                                    boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                                }}
                            >
                                +{members.length - 3}
                            </div>
                        )}
                    </div>
                    <div className="ml-6 glowing-text font-mono font-bold uppercase tracking-widest">
                        {members.length}_ACTIVE_MEMBERS
                    </div>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilAvatarGroup;

