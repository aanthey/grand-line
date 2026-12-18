import React, { useState } from 'react'
import { getCharactersUrl, toPoster } from './api.js'
import EmptyState from './components/EmptyState.jsx'
import ErrorState from './components/ErrorState.jsx'
import LoadingState from './components/LoadingState.jsx'
import SearchBar from './components/SearchBar.jsx'
import WantedPoster from './components/WantedPoster.jsx'
import useFetch from './hooks/useFetch.js'

export default function App() {
  const [query, setQuery] = useState('')
  const { data, loading, error, retry } = useFetch(getCharactersUrl(query))
  const posters = data ? data.map(toPoster) : []

  let content
  if (loading) {
    content = <LoadingState />
  } else if (error) {
    content = <ErrorState message={error.message} onRetry={retry} />
  } else if (posters.length === 0) {
    content = <EmptyState />
  } else {
    content = (
      <div className="poster-grid">
        {posters.map((poster) => (
          <WantedPoster
            key={poster.id}
            name={poster.name}
            bounty={poster.bounty}
            image={poster.image}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="site">
      <header className="site-header">
        <div className="container">
          <span className="wordmark">Grand Line</span>
        </div>
      </header>

      <main className="container site-main">
        <section className="hero" aria-labelledby="page-title">
          <h1 id="page-title">Bounty Board</h1>
          <p>Look up One Piece characters and their bounties.</p>
          <SearchBar hasSearch={query !== ''} onSearch={setQuery} onClear={() => setQuery('')} />
        </section>

        <section className="board" aria-labelledby="board-title">
          <h2 id="board-title">{query ? `Results for “${query}”` : 'Wanted posters'}</h2>
          {content}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">A One Piece fan project</div>
      </footer>
    </div>
  )
}
