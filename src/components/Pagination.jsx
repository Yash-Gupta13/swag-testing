const Pagination = ({ page, totalPages, onPageChange, onPrev, onNext }) => {
  if (totalPages <= 1) return null;

  // Generate page numbers to show
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      // Show all pages if not too many
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      // Calculate range around current page
      let start = Math.max(2, page - 1);
      let end = Math.min(totalPages - 1, page + 1);

      // Adjust to show enough pages
      if (page <= 3) {
        end = Math.min(maxVisible, totalPages - 1);
      } else if (page >= totalPages - 2) {
        start = Math.max(totalPages - maxVisible + 1, 2);
      }

      // Add ellipsis before
      if (start > 2) {
        pages.push("...");
      }

      // Add middle pages
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Add ellipsis after
      if (end < totalPages - 1) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      {/* Previous */}
      <button
        onClick={onPrev}
        disabled={page === 1}
        className={`px-3 py-2 text-sm font-medium rounded border transition-all cursor-pointer ${
          page === 1
            ? "border-gray-200 text-gray-300 cursor-not-allowed"
            : "border-gray-300 text-[#132322] hover:bg-[#132322] hover:text-white hover:border-[#132322]"
        }`}
      >
        ← Prev
      </button>

      {/* Page Numbers */}
      {pageNumbers.map((pageNum, index) =>
        pageNum === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-2 py-2 text-sm text-gray-400"
          >
            ...
          </span>
        ) : (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`w-10 h-10 text-sm font-medium rounded border transition-all cursor-pointer ${
              page === pageNum
                ? "bg-[#132322] text-white border-[#132322]"
                : "border-gray-300 text-[#132322] hover:bg-[#132322] hover:text-white hover:border-[#132322]"
            }`}
          >
            {pageNum}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={onNext}
        disabled={page === totalPages}
        className={`px-3 py-2 text-sm font-medium rounded border transition-all cursor-pointer ${
          page === totalPages
            ? "border-gray-200 text-gray-300 cursor-not-allowed"
            : "border-gray-300 text-[#132322] hover:bg-[#132322] hover:text-white hover:border-[#132322]"
        }`}
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;
