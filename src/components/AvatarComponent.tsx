import ComponentWrapper from './ComponentWrapper';

const AvatarComponent = () => (
    <ComponentWrapper title="25. Avatar" description="A display component for user profile images or initials, featuring an optional status indicator.">
        <div className="flex items-center space-x-6">
            {/* Online Avatar */}
            <div className="relative w-16 h-16">
                <div className="w-full h-full rounded-full bg-orange-500 flex items-center justify-center text-3xl font-bold text-white border-2 border-orange-400 shadow-lg shadow-orange-500/40">
                    A
                </div>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-[#1D1D1D] shadow-md shadow-green-500/50"></div>
            </div>
            
            {/* Offline Avatar */}
            <div className="relative w-16 h-16">
                <div className="w-full h-full rounded-full bg-[#3C3C3C] flex items-center justify-center text-3xl font-bold text-neutral-500 border-2 border-neutral-600">
                    G
                </div>
                <div className="absolute bottom-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-[#1D1D1D] shadow-md shadow-red-500/50"></div>
            </div>
        </div>
    </ComponentWrapper>
);

export default AvatarComponent;
