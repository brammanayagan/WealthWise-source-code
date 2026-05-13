

import React from "react";

function Pagination({ currentPage, totalItems, itemsPerPage, onPageChange }) {
  
  
  
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  
  
  
  if (totalPages <= 1) {
    return null;
  }

  
  
  
  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  
  
  
  return (
    <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
      >
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2.5 rounded-xl border font-medium transition-colors shadow-sm ${
            currentPage === page
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;