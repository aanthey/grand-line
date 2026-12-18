import React from 'react'

export default function WantedPoster({ name, bounty, image, onOpen }) {
  const [failedImage, setFailedImage] = React.useState(null)
  const hasBounty = bounty !== null

  return (
    <article className={onOpen ? 'poster poster-interactive' : 'poster'}>
      <p className="poster-label">{hasBounty ? 'Wanted' : 'On file'}</p>
      <div className="poster-photo">
        {image && failedImage !== image ? (
          <img
            src={image}
            alt={`Portrait of ${name}`}
            loading="lazy"
            onError={() => setFailedImage(image)}
          />
        ) : (
          <div className="missing-portrait">
            <span aria-hidden="true">⚓︎</span>
            Portrait unavailable
          </div>
        )}
      </div>
      <p className="poster-status">{hasBounty ? 'Dead or alive' : 'Character record'}</p>
      <h3 className="poster-name">{name}</h3>
      <p className="poster-bounty">
        {!hasBounty ? (
          'No known bounty'
        ) : (
          <>
            <span className="berry" aria-hidden="true">฿</span>
            {bounty.toLocaleString('en-US')}
            <span className="visually-hidden"> berries</span>
          </>
        )}
      </p>
      <div className="poster-issuer">Marine archive</div>
      {onOpen && (
        <button
          type="button"
          className="poster-action"
          aria-label={`View dossier for ${name}`}
          aria-haspopup="dialog"
          onClick={onOpen}
        >
          View dossier <span aria-hidden="true">→</span>
        </button>
      )}
    </article>
  )
}
