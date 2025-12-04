import { useToast } from '../context/ToastContext';
import ComponentWrapper from './ComponentWrapper';

const ToastWrapper = () => {
    const { showToast } = useToast();
    return (
        <ComponentWrapper title="22. Toast Notification" description="Non-blocking, transient messages that appear at the screen edge to confirm actions or report brief status changes.">
            <div className="flex flex-col space-y-3">
                <button
                    onClick={() => showToast('Action successfully completed.', 'success')}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 shadow-md transition-colors"
                >
                    Show Success Toast
                </button>
                <button
                    onClick={() => showToast('Configuration load failed.', 'error')}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 shadow-md transition-colors"
                >
                    Show Error Toast
                </button>
            </div>
        </ComponentWrapper>
    );
};

export default ToastWrapper;
