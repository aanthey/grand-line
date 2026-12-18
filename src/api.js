const BASE_URL = 'https://www.onepieceapi.com/api'
const STRAW_HAT_PIRATES_ID = '9dc22cad-1def-4d49-a9e7-2bbc5548a157'
// A valid id format that no character has, so the API answers 404 Not Found.
const MISSING_CHARACTER_ID = '00000000-0000-4000-8000-000000000000'

export function getCharactersUrl(query = '') {
  const params = new URLSearchParams({ limit: '20' })
  if (query) {
    params.set('q', query)
  } else {
    params.set('affiliation', STRAW_HAT_PIRATES_ID)
  }
  return `${BASE_URL}/characters?${params}`
}

export function getMissingCharacterUrl() {
  return `${BASE_URL}/characters/${MISSING_CHARACTER_ID}`
}

export function toPoster(character) {
  const activeBounty = character.bounties?.find((bounty) => bounty.is_active)

  return {
    id: character.id,
    name: character.name?.en ?? character.name?.romaji ?? 'Unknown pirate',
    bounty: activeBounty?.amount ?? null,
    image: character.image_url,
  }
}
