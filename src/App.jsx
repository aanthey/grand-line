import React, { useState } from 'react'
import { getCharactersUrl, getMissingCharacterUrl, getMostWantedUrl, toPoster } from './api.js'
import BoardControls from './components/BoardControls.jsx'
import EmptyState from './components/EmptyState.jsx'
import ErrorDemoButton from './components/ErrorDemoButton.jsx'
import ErrorState from './components/ErrorState.jsx'
import LoadingState from './components/LoadingState.jsx'
import SearchBar from './components/SearchBar.jsx'
import WantedPoster from './components/WantedPoster.jsx'
import useFetch from './hooks/useFetch.js'
import { arrangePosters } from './posters.js'

export default function App() {
  const [query, setQuery] = useState('')
  const [showErrorDemo, setShowErrorDemo] = useState(false)
  const [bountyOnly, setBountyOnly] = useState(false)
  const [sortOrder, setSortOrder] = useState('default')
  let url
  if (showErrorDemo) {
    url = getMissingCharacterUrl()
  } else if (query) {
    url = getCharactersUrl(query)
  } else {
    url = getMostWantedUrl()
  }
  const { data, loading, error, retry } = useFetch(url)
  const allPosters = data ? data.map(toPoster) : []
  const posters = arrangePosters(allPosters, { bountyOnly, sortOrder })

  function handleSearch(name) {
    setShowErrorDemo(false)
    setQuery(name)
  }

  function handleClear() {
    setShowErrorDemo(false)
    setQuery('')
  }

  function handleRetry() {
    if (showErrorDemo) {
      setShowErrorDemo(false)
    } else {
      retry()
    }
  }

  let content
  if (loading) {
    content = <LoadingState />
  } else if (error) {
    content = <ErrorState message={error.message} onRetry={handleRetry} />
  } else if (posters.length === 0) {
    const hint = allPosters.length > 0 ? 'Turn off Bounty only to see everyone.' : undefined
    content = <EmptyState hint={hint} />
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
          <SearchBar hasSearch={query !== ''} onSearch={handleSearch} onClear={handleClear} />
        </section>

        <section className="board" aria-labelledby="board-title">
          <div className="board-header">
            <h2 id="board-title">{query ? `Results for “${query}”` : 'Most wanted'}</h2>
            <div className="board-tools">
              <BoardControls
                bountyOnly={bountyOnly}
                sortOrder={sortOrder}
                onBountyOnlyChange={setBountyOnly}
                onSortOrderChange={setSortOrder}
              />
              <ErrorDemoButton active={showErrorDemo} onClick={() => setShowErrorDemo(true)} />
            </div>
          </div>
          {content}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">A One Piece fan project</div>
      </footer>
    </div>
  )
}
