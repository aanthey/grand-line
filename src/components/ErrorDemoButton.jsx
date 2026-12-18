import React from 'react'

export default function ErrorDemoButton({ active, onClick }) {
  return (
    <button
      type="button"
      className="button button-secondary error-demo"
      onClick={onClick}
      disabled={active}
    >
      Trigger error demo
    </button>
  )
}
