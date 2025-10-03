import React from "react";

type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    siblingCount?: number; // How many pages to show around the current one
};

const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    siblingCount = 1,
}) => {
    const DOTS = '...';

    const getPageNumbers = () => {
        const totalPageNumbers = siblingCount * 2 + 5;

        if (totalPages <= totalPageNumbers) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages);

        const showLeftDots = leftSiblingIndex > 2;
        const showRightDots = rightSiblingIndex < totalPages - 2;

        const firstPage = 1;
        const lastPage = totalPages;

        if (!showLeftDots && showRightDots) {
            const leftRange = Array.from(
                { length: siblingCount * 2 + 3 },
                (_, i) => i + 1
            );
            return [...leftRange, DOTS, totalPages];
        }

        if (showLeftDots && !showRightDots) {
            const rightRange = Array.from(
                { length: siblingCount * 2 + 3 },
                (_, i) => totalPages - (siblingCount * 2 + 2) + i
            );
            return [firstPage, DOTS, ...rightRange];
        }

        if (showLeftDots && showRightDots) {
            const middleRange = Array.from(
                { length: siblingCount * 2 + 1 },
                (_, i) => leftSiblingIndex + i
            );
            return [firstPage, DOTS, ...middleRange, DOTS, lastPage];
        }
    };

    const pageNumbers = getPageNumbers() || [];

    return (
        <div className="flex justify-center items-center space-x-2 mt-4">
            <button
                className="px-3 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Previous
            </button>

            {pageNumbers.map((page, index) => (
                <button
                    key={index}
                    className={`px-3 py-1 rounded border ${page === currentPage
                        ? "bg-blue-600 text-white"
                        : "bg-white hover:bg-gray-100"
                        }`}
                    onClick={() => typeof page === "number" && onPageChange(page)}
                    disabled={page === DOTS}
                >
                    {page}
                </button>
            ))}

            <button
                className="px-3 py-1 rounded border bg-white hover:bg-gray-100 disabled:opacity-50"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
