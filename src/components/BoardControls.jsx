import React from 'react'

export default function BoardControls({
  bountyOnly,
  sortOrder,
  onBountyOnlyChange,
  onSortOrderChange,
}) {
  return (
    <div className="board-controls">
      <label>
        <input
          type="checkbox"
          checked={bountyOnly}
          onChange={(event) => onBountyOnlyChange(event.target.checked)}
        />
        Bounties only
      </label>
      <label>
        Sort page by
        <select value={sortOrder} onChange={(event) => onSortOrderChange(event.target.value)}>
          <option value="default">Registry order</option>
          <option value="highest">Highest bounty</option>
          <option value="lowest">Lowest bounty</option>
        </select>
      </label>
    </div>
  )
}
