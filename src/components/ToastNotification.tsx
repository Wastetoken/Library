import { Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const ToastNotification = () => {
    const { toasts } = useToast();

    if (toasts.length === 0) return null;

    const getToastStyle = (type: 'info' | 'success' | 'error') => {
        switch (type) {
            case 'success':
                return 'border-green-500/50 bg-green-900/40 text-green-400';
            case 'error':
                return 'border-red-500/50 bg-red-900/40 text-red-400';
            case 'info':
            default:
                return 'border-orange-500/50 bg-orange-900/40 text-orange-400';
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 space-y-3">
            {toasts.map(toast => (
                <div 
                    key={toast.id} 
                    className={`w-80 p-4 rounded-xl shadow-2xl border ${getToastStyle(toast.type)} animate-in slide-in-from-right-4 fade-in-0 duration-500`}
                >
                    <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 flex-shrink-0" />
                        <span className="text-sm font-medium">{toast.message}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};
