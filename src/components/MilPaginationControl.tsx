import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';

const MilPaginationControl = () => {
    const [currentPage, setCurrentPage] = useState(3);
    const totalItems = 38;
    const itemsPerPage = 5;
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    const pages = useMemo(() => {
        const p = [];
        for (let i = 1; i <= totalPages; i++) {
            p.push(i);
        }
        return p;
    }, [totalPages]);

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

    const secondaryStyle = `
        bg-gradient-to-b from-[#464B3B] to-[#2C3023] 
        text-[#D4D4C8]
        border-[#1E2119] active:border-t-2 active:border-[#464B3B]
    `;

    const renderPageButton = (page: number) => (
        <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-10 h-10 rounded-md font-mono font-bold text-sm transition-all duration-200 border-b-4 active:border-b-2
                ${currentPage === page ? primaryStyle : secondaryStyle}
            `}
            style={currentPage === page ? {
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.3),0_2px_3px_rgba(0,0,0,0.5)'
            } : {
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
            }}
        >
            {page}
        </button>
    );

    return (
        <ComponentWrapper title="Pagination (Industrial)" description="Hardware-inspired pagination with frame styling and realistic metallic gray for active page.">
            <div className="w-full rounded-lg p-2" style={frameStyle}>
                <div className="rounded-md p-3 flex items-center justify-center space-x-2 flex-wrap" style={bezelStyle}>
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className={`w-10 h-10 rounded-md font-mono border-b-4 active:border-b-2 transition-all duration-200 ${secondaryStyle} disabled:opacity-30 disabled:cursor-not-allowed`}
                        style={{
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                        }}
                    >
                        <ChevronLeft className="w-5 h-5 mx-auto" />
                    </button>

                    {pages.slice(Math.max(0, currentPage - 2), Math.min(totalPages, currentPage + 1)).map(renderPageButton)}
                    {totalPages > 3 && currentPage < totalPages - 1 && <span className="glowing-text font-mono opacity-50">...</span>}
                    {totalPages > 3 && currentPage !== totalPages && renderPageButton(totalPages)}

                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className={`w-10 h-10 rounded-md font-mono border-b-4 active:border-b-2 transition-all duration-200 ${secondaryStyle} disabled:opacity-30 disabled:cursor-not-allowed`}
                        style={{
                            boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.1),0_2px_3px_rgba(0,0,0,0.5)'
                        }}
                    >
                        <ChevronRight className="w-5 h-5 mx-auto" />
                    </button>
                </div>
            </div>
        </ComponentWrapper>
    );
};

export default MilPaginationControl;

