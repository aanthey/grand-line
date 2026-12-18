import React, { useState } from 'react'
import { getCharactersUrl, toPoster } from '../api.js'
import useDebounce from '../hooks/useDebounce.js'
import useFetch from '../hooks/useFetch.js'

const MIN_LETTERS = 2
const MAX_SUGGESTIONS = 8

export default function SearchBar({ text, hasSearch, onTextChange, onSearch, onClear }) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  // Suggestions are requested only after typing pauses for 300ms,
  // so the API is not called on every keystroke.
  const typed = text.trim()
  const debouncedText = useDebounce(typed, 300)
  const showList = open && typed.length >= MIN_LETTERS
  const suggestionsUrl =
    showList && debouncedText.length >= MIN_LETTERS
      ? getCharactersUrl(debouncedText, MAX_SUGGESTIONS)
      : null
  const { data, loading, error, retry } = useFetch(suggestionsUrl)
  const suggestions = data ? data.map(toPoster) : []
  const waiting = loading || debouncedText !== typed
  const hasOptions = showList && !waiting && !error && suggestions.length > 0

  function closeList() {
    setOpen(false)
    setActiveIndex(-1)
  }

  function choose(suggestion) {
    closeList()
    onTextChange(suggestion.name)
    onSearch(suggestion.name)
  }

  function handleChange(event) {
    onTextChange(event.target.value)
    setOpen(true)
    setActiveIndex(-1)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      if (hasOptions) {
        setActiveIndex((index) => Math.min(index + 1, suggestions.length - 1))
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (hasOptions) {
        setActiveIndex((index) => Math.max(index - 1, -1))
      }
    } else if (event.key === 'Enter' && hasOptions && activeIndex >= 0) {
      event.preventDefault()
      choose(suggestions[activeIndex])
    } else if (event.key === 'Escape' && showList) {
      event.preventDefault()
      closeList()
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    closeList()
    const name = text.trim()
    if (name === '') {
      onClear()
    } else {
      onSearch(name)
    }
  }

  function handleClear() {
    closeList()
    onClear()
  }

  let listContent
  if (waiting) {
    listContent = <p className="suggestions-status">Searching…</p>
  } else if (error) {
    listContent = (
      <p className="suggestions-status">
        Couldn’t load suggestions.{' '}
        <button type="button" className="link-button" onClick={retry}>
          Retry
        </button>
      </p>
    )
  } else if (suggestions.length === 0) {
    listContent = <p className="suggestions-status">No matches</p>
  } else {
    listContent = (
      <ul id="search-suggestions" role="listbox" aria-label="Suggestions">
        {suggestions.map((suggestion, index) => (
          <li
            key={suggestion.id}
            id={`suggestion-${index}`}
            role="option"
            aria-selected={index === activeIndex}
            className={index === activeIndex ? 'suggestion active' : 'suggestion'}
            onClick={() => choose(suggestion)}
            onMouseEnter={() => setActiveIndex(index)}
          >
            <span>{suggestion.name}</span>
            {suggestion.bounty !== null && (
              <span className="suggestion-bounty">
                ฿{suggestion.bounty.toLocaleString('en-US')}
              </span>
            )}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <form className="search" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="search-label">
        Search the registry
      </label>
      <div className="search-field">
        <input
          id="search-input"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showList}
          aria-controls={hasOptions ? 'search-suggestions' : undefined}
          aria-activedescendant={
            hasOptions && activeIndex >= 0 ? `suggestion-${activeIndex}` : undefined
          }
          autoComplete="off"
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={closeList}
          placeholder="Enter a name, e.g. Zoro"
          maxLength={120}
        />
        {showList && (
          // preventDefault keeps focus in the input, so clicking a suggestion
          // does not blur the input and close the list before the click lands.
          <div className="suggestions" onMouseDown={(event) => event.preventDefault()}>
            {listContent}
          </div>
        )}
      </div>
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
