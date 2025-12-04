import { useState } from 'react';
import { X } from 'lucide-react';
import { CARD_STYLE } from '../constants/styles';
import ComponentWrapper from './ComponentWrapper';

const ModalDialog = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <ComponentWrapper title="24. Modal Dialog" description="A full-screen blocking overlay for critical confirmations or detailed form entries, showcasing a strong visual focus.">
            <button
                onClick={() => setIsOpen(true)}
                className="px-6 py-3 rounded-xl text-sm font-bold transition-all duration-200 active:scale-[0.98] bg-orange-600 hover:bg-orange-700 text-white shadow-lg"
            >
                Open Modal
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
                    <div className={`w-full max-w-sm ${CARD_STYLE} p-6 animate-in zoom-in-95 ease-out duration-300`}>
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-xl font-bold text-white">Confirm Data Sync</h3>
                            <button onClick={() => setIsOpen(false)} className="text-neutral-500 hover:text-white transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-neutral-400 text-sm mb-6">
                            Are you sure you want to proceed with this irreversible operation? All local data will be overwritten by server state.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-4 py-2 rounded-lg text-sm font-medium text-neutral-400 hover:text-white hover:bg-[#3C3C3C] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 shadow-md transition-colors"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </ComponentWrapper>
    );
};

export default ModalDialog;
