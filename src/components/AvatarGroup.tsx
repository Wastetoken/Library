import ComponentWrapper from './ComponentWrapper';

const AvatarGroup = () => {
    const members = [
        { initial: 'A', color: 'bg-red-500' },
        { initial: 'B', color: 'bg-orange-500' },
        { initial: 'C', color: 'bg-green-500' },
        { initial: 'D', color: 'bg-yellow-500' },
    ];

    return (
        <ComponentWrapper title="32. Avatar Group" description="A display of multiple user avatars stacked together to represent a team or group membership.">
            <div className="flex items-center">
                <div className="flex -space-x-4">
                    {members.slice(0, 3).map((member, index) => (
                        <div 
                            key={index} 
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white border-2 border-[#1D1D1D] shadow-lg ${member.color}`}
                            style={{ zIndex: members.length - index }}
                        >
                            {member.initial}
                        </div>
                    ))}
                    {members.length > 3 && (
                        <div 
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white border-2 border-[#1D1D1D] shadow-lg bg-[#3C3C3C]`}
                            style={{ zIndex: 0 }}
                        >
                            +{members.length - 3}
                        </div>
                    )}
                </div>
                <div className="ml-6 text-white/90 font-medium">
                    4 active members
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default AvatarGroup;
