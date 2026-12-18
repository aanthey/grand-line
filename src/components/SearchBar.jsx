import React, { useState } from 'react'

export default function SearchBar({ hasSearch, onSearch, onClear }) {
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const name = text.trim()
    if (name === '') {
      handleClear()
    } else {
      onSearch(name)
    }
  }

  function handleClear() {
    setText('')
    onClear()
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="visually-hidden">
        Character name
      </label>
      <input
        id="search-input"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Search by name, e.g. Zoro"
        maxLength={120}
      />
      <button type="submit" className="button">
        Search
      </button>
      {(hasSearch || text !== '') && (
        <button type="button" className="button button-secondary" onClick={handleClear}>
          Clear
        </button>
      )}
    </form>
  )
}
