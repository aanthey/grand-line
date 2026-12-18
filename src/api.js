const BASE_URL = 'https://www.onepieceapi.com/api'
export const PAGE_SIZE = 12
// A valid id format that no character has, so the API answers 404 Not Found.
const MISSING_CHARACTER_ID = '00000000-0000-4000-8000-000000000000'

export function getMostWantedUrl(page = 1) {
  const params = new URLSearchParams({
    isActive: 'true',
    sort: 'high',
    limit: String(PAGE_SIZE),
    page: String(page),
  })
  return `${BASE_URL}/bounties?${params}`
}

export function getCharactersUrl(query, limit = PAGE_SIZE, page = 1) {
  const params = new URLSearchParams({ q: query, limit: String(limit), page: String(page) })
  return `${BASE_URL}/characters?${params}`
}

export function getCharacterUrl(id) {
  return `${BASE_URL}/characters/${encodeURIComponent(id)}`
}

export function getMissingCharacterUrl() {
  return getCharacterUrl(MISSING_CHARACTER_ID)
}

export function getName(name, fallback = 'Unknown pirate') {
  return name?.en ?? name?.romaji ?? name?.jp ?? fallback
}

// Accepts an item from either list endpoint:
// /bounties items are a bounty with the character nested inside `characters`,
// /characters items are the character with a list of `bounties`.
export function toPoster(item) {
  if ('characters' in item) {
    return {
      id: item.id,
      characterId: item.character_id,
      name: getName(item.characters?.name),
      bounty: item.amount ?? null,
      image: item.characters?.image_url,
      details: null,
    }
  }

  const activeBounty = item.bounties?.find((bounty) => bounty.is_active)

  return {
    id: item.id,
    characterId: item.id,
    name: getName(item.name),
    bounty: activeBounty?.amount ?? null,
    image: item.image_url,
    details: item,
  }
}
