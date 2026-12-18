import React from 'react'

export default function Pagination({ page, totalPages, hasNext, loading, onPageChange, label }) {
  return (
    <nav className="pagination" aria-label={label}>
      <span className="page-indicator" role="status">
        Page {page}{totalPages !== null && ` of ${totalPages}`}
      </span>
      <div className="pagination-buttons">
        <button
          type="button"
          className="button button-secondary"
          disabled={loading || page === 1}
          onClick={() => onPageChange(page - 1)}
        >
          ← Previous
        </button>
        <button
          type="button"
          className="button button-secondary"
          disabled={loading || !hasNext}
          onClick={() => onPageChange(page + 1)}
        >
          Next →
        </button>
      </div>
    </nav>
  )
}
