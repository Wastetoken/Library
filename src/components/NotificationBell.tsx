import { useState } from 'react';
import { Bell } from 'lucide-react';
import { BUTTON_PILL_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const NotificationBell = () => {
    const [unreadCount, setUnreadCount] = useState(3);

    return (
        <ComponentWrapper title="31. Notification Bell" description="An iconic button that serves as an access point to system alerts, featuring a red badge for unread counts.">
            <div className="flex items-center justify-center space-x-6">
                <button 
                    onClick={() => setUnreadCount(0)}
                    className={`relative p-3 rounded-full ${BUTTON_PILL_STYLE} hover:bg-[#505050] transition-colors`}
                >
                    <Bell className="w-6 h-6 text-white" />
                    {unreadCount > 0 && (
                        <span className="absolute top-0 right-0 w-5 h-5 bg-red-600 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-[#1D1D1D] shadow-lg">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    )}
                </button>
                <div className="text-neutral-400 text-sm">
                    {unreadCount > 0 ? `You have ${unreadCount} unread alerts.` : 'No new notifications.'}
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default NotificationBell;
