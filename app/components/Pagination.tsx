interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  return (
    <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 py-10 sm:px-8">
      <button
        type="button"
        disabled={currentPage === 1}
        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 hover:border-emerald-400"
      >
        Previous
      </button>
      <div className="text-sm text-slate-600">
        Page {currentPage} of {totalPages}
      </div>
      <button
        type="button"
        disabled={currentPage === totalPages}
        className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition disabled:cursor-not-allowed disabled:opacity-50 hover:border-emerald-400"
      >
        Next
      </button>
    </div>
  );
}
