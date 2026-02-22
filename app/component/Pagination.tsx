"use client";

import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  size?: 'sm' | 'lg'; // Bootstrap sizing
  alignment?: 'start' | 'center' | 'end';
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  size,
  alignment = 'center'
}) => {
  if (totalPages <= 1) return null; // No need for pagination if only 1 page

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const alignmentClass = `justify-content-${alignment}`;
  const sizeClass = size ? `pagination-${size}` : '';

  return (
    <nav aria-label="Page navigation">
      <ul className={`pagination ${alignmentClass} ${sizeClass}`}>
        
        {/* Previous Button */}
        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
          <button 
            className="page-link" 
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            &laquo;
          </button>
        </li>

        {/* Page Numbers */}
        {pages.map((page) => (
          <li 
            key={page} 
            className={`page-item ${currentPage === page ? 'active' : ''}`}
          >
            <button className="page-link" onClick={() => onPageChange(page)}>
              {page}
            </button>
          </li>
        ))}

        {/* Next Button */}
        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
          <button 
            className="page-link" 
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            &raquo;
          </button>
        </li>
      </ul>
    </nav>
  );
};

