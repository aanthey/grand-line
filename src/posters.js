export function arrangePosters(posters, { bountyOnly, sortOrder }) {
  let result = posters
  if (bountyOnly) {
    result = result.filter((poster) => poster.bounty !== null)
  }
  if (sortOrder !== 'default') {
    result = [...result].sort((a, b) => compareBounties(a, b, sortOrder))
  }
  return result
}

function compareBounties(a, b, sortOrder) {
  if (a.bounty === b.bounty) return 0
  // Posters without a bounty always go last.
  if (a.bounty === null) return 1
  if (b.bounty === null) return -1
  return sortOrder === 'highest' ? b.bounty - a.bounty : a.bounty - b.bounty
}
