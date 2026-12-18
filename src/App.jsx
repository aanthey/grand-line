import React, { useRef, useState } from 'react'
import { getCharactersUrl, getMissingCharacterUrl, getMostWantedUrl, PAGE_SIZE, toPoster } from './api.js'
import BoardControls from './components/BoardControls.jsx'
import CharacterDossier from './components/CharacterDossier.jsx'
import EmptyState from './components/EmptyState.jsx'
import ErrorDemoButton from './components/ErrorDemoButton.jsx'
import ErrorState from './components/ErrorState.jsx'
import LoadingState from './components/LoadingState.jsx'
import Pagination from './components/Pagination.jsx'
import SearchBar from './components/SearchBar.jsx'
import WantedPoster from './components/WantedPoster.jsx'
import useFetch from './hooks/useFetch.js'
import { arrangePosters } from './posters.js'

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const [showErrorDemo, setShowErrorDemo] = useState(false)
  const [bountyOnly, setBountyOnly] = useState(false)
  const [sortOrder, setSortOrder] = useState('default')
  const [page, setPage] = useState(1)
  const [selectedPoster, setSelectedPoster] = useState(null)
  const boardRef = useRef(null)
  const boardTitleRef = useRef(null)
  let url
  if (showErrorDemo) {
    url = getMissingCharacterUrl()
  } else if (query) {
    url = getCharactersUrl(query, PAGE_SIZE, page)
  } else {
    url = getMostWantedUrl(page)
  }
  const { data, totalCount, loading, error, retry } = useFetch(url)
  const allPosters = Array.isArray(data) ? data.map(toPoster) : []
  const totalPages = totalCount === null ? null : Math.max(1, Math.ceil(totalCount / PAGE_SIZE))
  const hasNext = !error && (totalPages === null ? allPosters.length === PAGE_SIZE : page < totalPages)
  // Until the typed text is submitted, use it to filter the posters already loaded.
  const typed = text.trim()
  const nameFilter = typed.toLowerCase() === query.toLowerCase() ? '' : typed
  const posters = arrangePosters(allPosters, { bountyOnly, sortOrder, nameFilter })

  function handleSearch(name) {
    setShowErrorDemo(false)
    setQuery(name)
    setPage(1)
  }

  function handleClear() {
    setText('')
    setShowErrorDemo(false)
    setQuery('')
    setPage(1)
  }

  function handlePageChange(nextPage) {
    setPage(nextPage)
    boardRef.current?.scrollIntoView({ block: 'start' })
    boardTitleRef.current?.focus({ preventScroll: true })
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
    content = <LoadingState count={PAGE_SIZE} />
  } else if (error) {
    content = <ErrorState message={error.message} onRetry={handleRetry} />
  } else if (posters.length === 0) {
    let hint
    if (allPosters.length > 0 && nameFilter) {
      hint = 'Press Enter to search all characters.'
    } else if (allPosters.length > 0) {
      hint = 'Turn off Bounties only to see every record.'
    }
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
            onOpen={() => setSelectedPoster(poster)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="site">
      <header className="site-header">
        <div className="container header-inner">
          <button
            type="button"
            className="marine-brand"
            onClick={handleClear}
            aria-label="Marine Headquarters, return to the first page"
          >
            <span className="marine-emblem" aria-hidden="true">⚓︎</span>
            <span>
              <span className="wordmark">Marine</span>
              <span className="brand-caption">Headquarters</span>
            </span>
          </button>
          <div className="header-office">
            <span>World Government</span>
            <strong>Grand Line Records Office</strong>
          </div>
        </div>
      </header>

      <main className="container site-main">
        <section className="hero" aria-labelledby="page-title">
          <div className="hero-intro">
            <p className="eyebrow">Marine Intelligence Division</p>
            <h1 id="page-title">Wanted Registry</h1>
            <p className="hero-description">Consult bounty records from across the Grand Line.</p>
          </div>
          <div className="registry-search">
            <SearchBar
              text={text}
              hasSearch={query !== ''}
              onTextChange={setText}
              onSearch={handleSearch}
              onClear={handleClear}
            />
          </div>
        </section>

        <section ref={boardRef} className="board" aria-labelledby="board-title">
          <div className="board-header">
            <div className="board-heading">
              <h2 id="board-title" ref={boardTitleRef} tabIndex={-1}>
                {query ? `Results for “${query}”` : 'Most wanted'}
              </h2>
              {!loading && !error && (
                <span className="record-count" role="status">
                  {posters.length}
                  {totalCount !== null && totalCount !== posters.length && ` of ${totalCount}`}
                  {' '}{(totalCount ?? posters.length) === 1 ? 'record' : 'records'}
                </span>
              )}
            </div>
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
          {!showErrorDemo && (
            <Pagination
              page={page}
              totalPages={totalPages}
              hasNext={hasNext}
              loading={loading}
              onPageChange={handlePageChange}
              label="Record pages"
            />
          )}
          {content}
          {!loading && !error && posters.length > 0 && (page > 1 || hasNext) && (
            <Pagination
              page={page}
              totalPages={totalPages}
              hasNext={hasNext}
              loading={loading}
              onPageChange={handlePageChange}
              label="Record pages at end"
            />
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Marine Headquarters · Grand Line Records Office</span>
          <span>A One Piece fan project</span>
        </div>
      </footer>
      {selectedPoster && (
        <CharacterDossier
          poster={selectedPoster}
          onClose={() => setSelectedPoster(null)}
        />
      )}
    </div>
  )
}
