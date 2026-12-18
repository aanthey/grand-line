import React, { useEffect, useRef } from 'react'
import { getCharacterUrl, getName } from '../api.js'
import useFetch from '../hooks/useFetch.js'
import ErrorState from './ErrorState.jsx'
import WantedPoster from './WantedPoster.jsx'

function fieldText(value) {
  if (Array.isArray(value)) {
    return value.map(fieldText).filter(Boolean).join(', ')
  }
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value).trim()
  }
  return getName(value, '')
}

function CharacterDetails({ character }) {
  const extra = character.extra_data ?? {}
  const affiliations = character.affiliations ?? []
  const currentAffiliations = affiliations
    .filter((affiliation) => affiliation.is_active)
    .map((affiliation) => getName(affiliation.name, ''))
    .filter(Boolean)
  const formerAffiliations = affiliations
    .filter((affiliation) => affiliation.is_active === false)
    .map((affiliation) => getName(affiliation.name, ''))
    .filter(Boolean)
  const fruits = (character.devil_fruits ?? [])
    .filter((fruit) => fruit.is_active)
    .map((fruit) => getName(fruit.name, ''))
    .filter(Boolean)
  const history = [...(character.bounties ?? [])].sort(
    (a, b) => Number(b.is_active) - Number(a.is_active) || (b.amount ?? -1) - (a.amount ?? -1),
  )

  return (
    <>
      <section aria-labelledby="identity-heading">
        <h3 id="identity-heading" className="dossier-section-heading">Identity record</h3>
        <dl className="dossier-fields">
          <div className="dossier-field">
            <dt>Status</dt>
            <dd>{character.status || 'Unknown'}</dd>
          </div>
          <div className="dossier-field">
            <dt>Origin</dt>
            <dd>{fieldText(extra.origin) || 'Unlisted'}</dd>
          </div>
          <div className="dossier-field">
            <dt>Age</dt>
            <dd>{character.age ?? 'Unlisted'}</dd>
          </div>
          <div className="dossier-field">
            <dt>Height</dt>
            <dd>{character.height == null ? 'Unlisted' : `${character.height} cm`}</dd>
          </div>
          <div className="dossier-field dossier-field-wide">
            <dt>Affiliations</dt>
            <dd>{currentAffiliations.join(', ') || fieldText(extra.affiliation) || 'Unlisted'}</dd>
          </div>
          {formerAffiliations.length > 0 && (
            <div className="dossier-field dossier-field-wide">
              <dt>Former affiliations</dt>
              <dd>{formerAffiliations.join(', ')}</dd>
            </div>
          )}
          {fieldText(extra.occupation) && (
            <div className="dossier-field dossier-field-wide">
              <dt>Occupation</dt>
              <dd>{fieldText(extra.occupation)}</dd>
            </div>
          )}
          {fruits.length > 0 && (
            <div className="dossier-field dossier-field-wide">
              <dt>Devil fruit</dt>
              <dd>{fruits.join(', ')}</dd>
            </div>
          )}
        </dl>
      </section>

      <section className="dossier-history" aria-labelledby="history-heading">
        <h3 id="history-heading" className="dossier-section-heading">Bounty history</h3>
        {history.length === 0 ? (
          <p className="status-detail">No bounties on file.</p>
        ) : (
          <ul className="bounty-history">
            {history.map((bounty) => (
              <li key={bounty.id}>
                <span className="history-amount">
                  {bounty.amount == null ? 'Amount unlisted' : (
                    <>
                      <span className="berry" aria-hidden="true">฿</span>
                      {bounty.amount.toLocaleString('en-US')}
                      <span className="visually-hidden"> berries</span>
                    </>
                  )}
                </span>
                <span className={bounty.is_active ? 'history-status history-current' : 'history-status'}>
                  {bounty.is_active ? 'Current' : 'Former'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}

export default function CharacterDossier({ poster, onClose }) {
  const dialogRef = useRef(null)
  const detailUrl = !poster.details && poster.characterId ? getCharacterUrl(poster.characterId) : null
  const { data, loading, error, retry } = useFetch(detailUrl)
  const character = poster.details ?? data

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    dialog.showModal()

    return () => {
      if (dialog.open) dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [])

  function handleCancel(event) {
    event.preventDefault()
    onClose()
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="character-dossier"
      aria-labelledby="dossier-title"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className="dossier-header">
        <div>
          <p className="dossier-caption">Marine Intelligence · Character dossier</p>
          <h2 id="dossier-title">{poster.name}</h2>
        </div>
        <button type="button" className="dossier-close" onClick={onClose} aria-label="Close dossier">
          ×
        </button>
      </div>
      <div className="dossier-layout">
        <WantedPoster name={poster.name} bounty={poster.bounty} image={poster.image} />
        <div className="dossier-details">
          {loading ? (
            <p className="status-text" role="status">Retrieving character dossier…</p>
          ) : error ? (
            <ErrorState message={error.message} onRetry={retry} />
          ) : character ? (
            <CharacterDetails character={character} />
          ) : (
            <p className="status-text">No detailed record on file.</p>
          )}
        </div>
      </div>
    </dialog>
  )
}
