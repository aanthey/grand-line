const BASE_URL = 'https://www.onepieceapi.com/api'
const MOST_WANTED_COUNT = '32'
// A valid id format that no character has, so the API answers 404 Not Found.
const MISSING_CHARACTER_ID = '00000000-0000-4000-8000-000000000000'

export function getMostWantedUrl() {
  const params = new URLSearchParams({
    isActive: 'true',
    sort: 'high',
    limit: MOST_WANTED_COUNT,
  })
  return `${BASE_URL}/bounties?${params}`
}

export function getCharactersUrl(query, limit = 20) {
  const params = new URLSearchParams({ q: query, limit: String(limit) })
  return `${BASE_URL}/characters?${params}`
}

export function getMissingCharacterUrl() {
  return `${BASE_URL}/characters/${MISSING_CHARACTER_ID}`
}

function getName(name) {
  return name?.en ?? name?.romaji ?? 'Unknown pirate'
}

// Accepts an item from either list endpoint:
// /bounties items are a bounty with the character nested inside `characters`,
// /characters items are the character with a list of `bounties`.
export function toPoster(item) {
  if (item.characters) {
    return {
      id: item.id,
      name: getName(item.characters.name),
      bounty: item.amount,
      image: item.characters.image_url,
    }
  }

  const activeBounty = item.bounties?.find((bounty) => bounty.is_active)

  return {
    id: item.id,
    name: getName(item.name),
    bounty: activeBounty?.amount ?? null,
    image: item.image_url,
  }
}
