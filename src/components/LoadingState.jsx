import React from 'react'

export default function LoadingState({ count = 6 }) {
  return (
    <div role="status">
      <p className="status-text">Retrieving bounty records…</p>
      <div className="poster-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="poster-skeleton" />
        ))}
      </div>
    </div>
  )
}
