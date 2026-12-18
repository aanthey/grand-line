import React from 'react'

export default function SearchBar({ text, hasSearch, onTextChange, onSearch, onClear }) {
  function handleSubmit(event) {
    event.preventDefault()
    const name = text.trim()
    if (name === '') {
      onClear()
    } else {
      onSearch(name)
    }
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
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="Search by name, e.g. Zoro"
        maxLength={120}
      />
      <button type="submit" className="button">
        Search
      </button>
      {(hasSearch || text !== '') && (
        <button type="button" className="button button-secondary" onClick={onClear}>
          Clear
        </button>
      )}
    </form>
  )
}
