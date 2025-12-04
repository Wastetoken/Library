import { useToast } from '../context/ToastContext';
import ComponentWrapper from './ComponentWrapper';

const MilToastWrapper = () => {
    const { showToast } = useToast();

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

    const primaryStyle = `
        bg-gradient-to-b from-[#3a3d40] to-[#1f2123] 
        text-white
        border-[#0f1011] active:border-t-2 active:border-[#4a4d50]
    `;

    return (
        <ComponentWrapper title="Toast Notification (Industrial)" description="Hardware-inspired toast buttons with frame styling and terminal green text.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 flex flex-col space-y-3" style={bezelStyle}>
                    <button
                        onClick={() => showToast('Action successfully completed.', 'success')}
                        className={`px-4 py-2 rounded-md font-mono font-bold text-sm uppercase tracking-widest border-b-4 active:border-b-2 transition-all duration-200 ${primaryStyle}`}
                        style={{
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
                        }}
                    >
                        SHOW_SUCCESS_TOAST
                    </button>
                    <button
                        onClick={() => showToast('Configuration load failed.', 'error')}
                        className={`px-4 py-2 rounded-md font-mono font-bold text-sm uppercase tracking-widest border-b-4 active:border-b-2 transition-all duration-200 bg-gradient-to-b from-red-800 to-red-900 border-red-900 text-white`}
                        style={{
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.2),0_2px_3px_rgba(0,0,0,0.5)'
                        }}
                    >
                        SHOW_ERROR_TOAST
                    </button>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilToastWrapper;

