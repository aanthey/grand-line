import React from 'react'

export default function EmptyState({ hint = 'Try a different name.' }) {
  return (
    <div className="status-box" role="status">
      <p className="status-title">No characters found</p>
      <p className="status-detail">{hint}</p>
    </div>
  )
}
