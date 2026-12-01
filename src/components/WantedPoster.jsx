import React from 'react'

export default function WantedPoster({ name, bounty }) {
  return (
    <article className="poster">
      <p className="poster-label">Wanted</p>
      <h3 className="poster-name">{name}</h3>
      <p className="poster-bounty">
        {bounty === null ? (
          <span>No known bounty</span>
        ) : (
          <>
            {bounty.toLocaleString('en-US')} <span>berries</span>
          </>
        )}
      </p>
    </article>
  )
}
