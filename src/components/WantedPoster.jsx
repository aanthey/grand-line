import React from 'react'

export default function WantedPoster({ name, bounty, image }) {
  return (
    <article className="poster">
      <p className="poster-label">Wanted</p>
      <div className="poster-photo">
        {image ? (
          <img src={image} alt={`Portrait of ${name}`} loading="lazy" />
        ) : (
          <span>No portrait</span>
        )}
      </div>
      <h3 className="poster-name">{name}</h3>
      <p className="poster-bounty">
        {bounty === null ? (
          'No known bounty'
        ) : (
          <>
            <span className="berry" aria-hidden="true">฿</span>
            {bounty.toLocaleString('en-US')}
            <span className="visually-hidden"> berries</span>
          </>
        )}
      </p>
    </article>
  )
}
