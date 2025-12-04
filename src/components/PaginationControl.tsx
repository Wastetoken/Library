import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ComponentWrapper from './ComponentWrapper';
import { VOLUMETRIC_ACTIVE_STYLE, BUTTON_PILL_STYLE } from '../constants/styles';

const PaginationControl = () => {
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

    const renderPageButton = (page: number) => (
        <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-10 h-10 rounded-full text-sm font-medium transition-all duration-200
                ${currentPage === page
                    ? `${VOLUMETRIC_ACTIVE_STYLE} text-white`
                    : `${BUTTON_PILL_STYLE} text-neutral-400 hover:bg-[#505050]`
                }`}
        >
            {page}
        </button>
    );

    return (
        <ComponentWrapper title="12. Pagination (FIXED)" description="Navigation controls for traversing multi-page data sets or sequences. Now functional and responsive.">
            <div className="flex items-center justify-center space-x-2 flex-wrap">
                <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className={`w-10 h-10 rounded-full ${BUTTON_PILL_STYLE} text-neutral-400 hover:bg-[#505050] disabled:opacity-30 disabled:cursor-not-allowed`}
                >
                    <ChevronLeft className="w-5 h-5 mx-auto" />
                </button>

                {pages.slice(Math.max(0, currentPage - 2), Math.min(totalPages, currentPage + 1)).map(renderPageButton)}
                {totalPages > 3 && currentPage < totalPages - 1 && <span className="text-neutral-500">...</span>}
                {totalPages > 3 && currentPage !== totalPages && renderPageButton(totalPages)}

                <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className={`w-10 h-10 rounded-full ${BUTTON_PILL_STYLE} text-neutral-400 hover:bg-[#505050] disabled:opacity-30 disabled:cursor-not-allowed`}
                >
                    <ChevronRight className="w-5 h-5 mx-auto" />
                </button>
            </div>
        </ComponentWrapper>
    );
};

export default PaginationControl;
