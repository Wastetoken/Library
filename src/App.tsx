import { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { componentCategories, componentListFlat } from './componentList';
import { ToastNotification } from './components/ToastNotification';
import { useToast } from './context/ToastContext';
import MilButtonControl from './components/MilButtonControl';

const BASE_COLOR = '#0a0a0f';

const activeButtonShadowStyle = {
    boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -2px 4px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.6), 0 8px 16px rgba(0,0,0,0.4), 0 0 24px rgba(255,107,0,0.5), 0 0 48px rgba(255,107,0,0.3)'
};

function App() {
    const [activeKey, setActiveKey] = useState('MilButton');
    const ActiveComponent = componentListFlat.find(c => c.key === activeKey)?.component || MilButtonControl;
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { toasts } = useToast();
    const sidebarScrollRef = useRef<HTMLDivElement>(null);
    const scrollPositionRef = useRef<number>(0);

    const Sidebar = () => {
        useEffect(() => {
            const container = sidebarScrollRef.current;
            if (container && scrollPositionRef.current > 0) {
                const savedScroll = scrollPositionRef.current;
                requestAnimationFrame(() => {
                    if (container) {
                        container.scrollTop = savedScroll;
                    }
                });
            }
        });

        return (
            <div 
                ref={sidebarScrollRef}
                className={`fixed inset-y-0 left-0 z-40 w-96 backdrop-blur-md transition-transform duration-300 md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} border border-white/10 p-10 border-r border-white/10 overflow-y-auto`}
                style={{
                    background: 'linear-gradient(to bottom, #1a0f0a, #2a1815)',
                    boxShadow: 'inset 0 6px 12px rgba(78,78,76,0.8), inset 0 -6px 12px rgba(0,0,0,1), 0 12px 24px rgba(0,0,0,1), 0 24px 48px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.7), 0 0 80px rgba(0,0,0,0.5)'
                }}
                onScroll={(e) => {
                    scrollPositionRef.current = e.currentTarget.scrollTop;
                }}
            >
                <div className="flex justify-between items-center mb-12 pt-4">
                    <h1 className="text-xl md:text-2xl font-bold text-orange-400 uppercase text-center flex-1" style={{ fontFamily: '"Foldit", sans-serif', fontWeight: 700 }}>
                        Volumetric Kit
                    </h1>
                    <button 
                        onClick={() => setIsSidebarOpen(false)} 
                        className="md:hidden text-neutral-400 hover:text-white transition-colors"
                    >
                        <X className="w-10 h-10" />
                    </button>
                </div>
                
                <nav 
                    className="space-y-8 h-[calc(100vh-140px)] scrollbar-thin scrollbar-thumb-[#3c3c3c] scrollbar-track-[#0a0a0f]"
                >
                {componentCategories.map(category => (
                    <div key={category.name}>
                        <h2 className="text-neutral-400 text-lg uppercase tracking-widest font-semibold pt-4 pb-4 flex items-center gap-4 border-t border-white/10">
                            <category.icon className="w-8 h-8" />
                            {category.name}
                        </h2>
                        <div className="space-y-3">
                            {category.components.map((item) => (
                                <button
                                    key={item.key}
                                    type="button"
                                    onClick={(e) => { 
                                        e.preventDefault();
                                        e.stopPropagation();
                                        const container = sidebarScrollRef.current;
                                        const currentScroll = container?.scrollTop || 0;
                                        scrollPositionRef.current = currentScroll;
                                        
                                        setActiveKey(item.key); 
                                        setIsSidebarOpen(false);
                                        
                                        e.currentTarget.blur();
                                        
                                        // Restore scroll immediately and after render
                                        if (container) {
                                            container.scrollTop = currentScroll;
                                        }
                                        requestAnimationFrame(() => {
                                            if (container) {
                                                container.scrollTop = currentScroll;
                                            }
                                        });
                                    }}
                                    onMouseDown={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                    }}
                                    className={`w-full text-left flex items-center gap-5 px-8 py-5 rounded-xl transition-all duration-200 text-xl font-medium
                                        ${activeKey === item.key
                                            ? 'bg-orange-700/70 border-orange-500/40 text-white'
                                            : 'text-neutral-300 hover:bg-white/10'
                                        }`}
                                    style={activeKey === item.key ? activeButtonShadowStyle : {}}
                                >
                                    {item.name}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
                <div className="h-16"></div>
            </nav>
        </div>
        );
    };

    return (
        <div 
            className="min-h-screen font-['Inter'] flex" 
            style={{ backgroundColor: BASE_COLOR }}
        >
            <Sidebar />

            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/80 z-30 md:hidden" 
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
            )}

            <main className="flex-1 md:ml-96 p-10 md:p-16 transition-all duration-300">
                <header className="flex md:hidden items-center justify-between p-8 bg-[#1D1D1D] rounded-xl mb-10 shadow-lg border border-white/10">
                    <h1 className="text-xl font-bold text-orange-400 uppercase flex-1 text-center" style={{ fontFamily: '"Foldit", sans-serif', fontWeight: 700 }}>Volumetric Kit</h1>
                    <button onClick={() => setIsSidebarOpen(true)} className="text-white">
                        <Menu className="w-10 h-10" />
                    </button>
                </header>

                <div className="p-8 md:p-0">
                    <ActiveComponent />
                </div>
            </main>
            
            <ToastNotification toasts={toasts} />
        </div>
    );
}

export default App;
