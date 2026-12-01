import React from 'react'

export default function EmptyState() {
  return (
    <div className="status-box" role="status">
      <p className="status-title">No characters found</p>
      <p className="status-detail">Try a different name.</p>
    </div>
  )
}
