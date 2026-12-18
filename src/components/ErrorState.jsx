import React from 'react'

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="status-box" role="alert">
      <p className="status-title">Couldn’t retrieve records.</p>
      <p className="status-detail">{message}</p>
      <button type="button" className="button" onClick={onRetry}>
        Retry
      </button>
    </div>
  )
}
